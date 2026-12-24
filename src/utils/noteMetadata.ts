import {seccionMesa} from './fuentes.ts'
import {urlDeSlug} from './sala.ts'
import { BLUEPRINT_LIMITS, type LocalBookmark, type LocalShiurCheckpoint, type LocalStudyNote } from './studyValidation.ts';

export const PRESET_NOTE_TAGS = [
  'Destacado',
  'Fuente',
  'Reflexión',
  'Duda',
  'Halajá',
  'Parashá',
] as const;

export interface NoteAnchor {
  page?: number;
  chapter?: string;
  section?: string;
  mode?: 'pdf' | 'guide' | 'split';
}

export interface ParsedStudyNote {
  body: string;
  quote?: string;
  tags: string[];
  anchor?: NoteAnchor;
  /** Nombre del cuaderno propio en que vive la nota. Sin él, se acomoda sola en Séfer shelí o en Notas de estudio. */
  cuaderno?: string;
  /** Foto pegada en la página. La imagen queda en el dispositivo; aquí solo viajan su clave y su tamaño. */
  foto?: FotoDeNota;
  isHighlight: boolean;
}

export interface FotoDeNota { id: string; w: number; h: number }
export const limpiarCuaderno = (v: unknown) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').replace(/-->/g, '').trim().slice(0, 40) : '';
function limpiarFoto(v: unknown): FotoDeNota | undefined {
  const f = v as FotoDeNota | undefined;
  return f && typeof f === 'object' && typeof f.id === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(f.id) && f.w > 0 && f.h > 0
    ? { id: f.id, w: Math.round(f.w), h: Math.round(f.h) }
    : undefined;
}

const META_PREFIX = '<!--blm:';
const META_SUFFIX = '-->';

export function normalizeTag(raw: string): string {
  return raw
    .trim()
    .replace(/^#+/, '')
    .replace(/\s+/g, ' ')
    .slice(0, 28);
}

export function sanitizeNoteTags(tags: string[] | undefined): string[] {
  if (!Array.isArray(tags)) return [];
  const seen = new Map<string, string>();
  for (const raw of tags) {
    const clean = normalizeTag(raw);
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.set(key, clean);
    }
    if (seen.size >= 6) break;
  }
  return Array.from(seen.values());
}

/**
 * Serializes optional structured study metadata (page/chapter anchor, tags, highlighted excerpt)
 * cleanly inside the note's `content` string so it stays 100% compatible with existing
 * Firestore security rules (`content` <= 4000 chars) and remains human-readable.
 */
export function serializeStructuredNote(input: {
  body: string;
  quote?: string;
  tags?: string[];
  anchor?: NoteAnchor;
  cuaderno?: string;
  foto?: FotoDeNota;
}): string {
  const cleanBody = input.body.trim();
  const cleanQuote = input.quote?.trim().slice(0, 900) || '';
  const cleanTags = sanitizeNoteTags(input.tags);
  const cleanAnchor: NoteAnchor | undefined =
    input.anchor && (input.anchor.page || input.anchor.chapter || input.anchor.section)
      ? {
          ...(input.anchor.page && Number.isInteger(input.anchor.page) && input.anchor.page > 0
            ? { page: input.anchor.page }
            : {}),
          ...(input.anchor.chapter?.trim()
            ? { chapter: input.anchor.chapter.trim().slice(0, 120) }
            : {}),
          ...(input.anchor.section?.trim()
            ? { section: input.anchor.section.trim().slice(0, 120) }
            : {}),
          ...(input.anchor.mode ? { mode: input.anchor.mode } : {}),
        }
      : undefined;

  const cuaderno = limpiarCuaderno(input.cuaderno), foto = limpiarFoto(input.foto);
  const hasMeta = Boolean(cleanTags.length > 0 || cleanAnchor || cleanQuote || cuaderno || foto);
  if (!hasMeta) {
    return cleanBody.slice(0, BLUEPRINT_LIMITS.maxNoteContentLength);
  }

  const metaPayload: {
    t?: string[];
    a?: NoteAnchor;
    q?: string;
    n?: string;
    i?: FotoDeNota;
  } = {};
  if (cleanTags.length > 0) metaPayload.t = cleanTags;
  if (cleanAnchor && Object.keys(cleanAnchor).length > 0) metaPayload.a = cleanAnchor;
  if (cleanQuote) metaPayload.q = cleanQuote;
  if (cuaderno) metaPayload.n = cuaderno;
  if (foto) metaPayload.i = foto;

  const header = `${META_PREFIX}${JSON.stringify(metaPayload)}${META_SUFFIX}`;
  const separator = cleanBody ? '\n' : '';
  const maxBodyLen = Math.max(
    0,
    BLUEPRINT_LIMITS.maxNoteContentLength - header.length - separator.length
  );
  const trimmedBody = cleanBody.slice(0, maxBodyLen);
  const combined = `${header}${separator}${trimmedBody}`;

  if (combined.length <= BLUEPRINT_LIMITS.maxNoteContentLength) {
    return combined;
  }
  return cleanBody.slice(0, BLUEPRINT_LIMITS.maxNoteContentLength);
}

/**
 * Parses a note's `content` string into structured fields.
 * Plain legacy notes without metadata return cleanly with empty tags and undefined anchor.
 */
export function parseStructuredNote(content: string): ParsedStudyNote {
  if (!content || !content.startsWith(META_PREFIX)) {
    return {
      body: content || '',
      tags: [],
      isHighlight: false,
    };
  }

  const endIdx = content.indexOf(META_SUFFIX);
  if (endIdx === -1) {
    return {
      body: content,
      tags: [],
      isHighlight: false,
    };
  }

  const jsonRaw = content.slice(META_PREFIX.length, endIdx);
  const rest = content.slice(endIdx + META_SUFFIX.length).replace(/^\n/, '');

  try {
    const parsed = JSON.parse(jsonRaw) as {
      t?: string[];
      a?: NoteAnchor;
      q?: string;
      n?: string;
      i?: FotoDeNota;
    };
    const tags = sanitizeNoteTags(parsed.t);
    const quote = typeof parsed.q === 'string' && parsed.q.trim() ? parsed.q.trim() : undefined;
    const anchor =
      parsed.a && typeof parsed.a === 'object'
        ? {
            ...(typeof parsed.a.page === 'number' && parsed.a.page > 0
              ? { page: parsed.a.page }
              : {}),
            ...(typeof parsed.a.chapter === 'string' && parsed.a.chapter.trim()
              ? { chapter: parsed.a.chapter.trim() }
              : {}),
            ...(typeof parsed.a.section === 'string' && parsed.a.section.trim()
              ? { section: parsed.a.section.trim() }
              : {}),
            ...(parsed.a.mode === 'pdf' || parsed.a.mode === 'guide' || parsed.a.mode === 'split'
              ? { mode: parsed.a.mode }
              : {}),
          }
        : undefined;

    const isHighlight =
      Boolean(quote) || tags.some((t) => t.toLowerCase() === 'destacado');

    return {
      body: rest,
      quote,
      tags,
      anchor: anchor && Object.keys(anchor).length > 0 ? anchor : undefined,
      cuaderno: limpiarCuaderno(parsed.n) || undefined,
      foto: limpiarFoto(parsed.i),
      isHighlight,
    };
  } catch {
    return {
      body: content,
      tags: [],
      isHighlight: false,
    };
  }
}

export function formatAnchorLabel(anchor?: NoteAnchor): string {
  if (!anchor) return '';
  const parts: string[] = [];
  if (anchor.page) parts.push(`p. ${anchor.page}`);
  if (anchor.chapter) parts.push(anchor.chapter);
  else if (anchor.section) parts.push(anchor.section);
  return parts.join(' · ');
}

export function getNoteTargetUrl(shiurSlug: string, anchor?: NoteAnchor): string {
  if (!shiurSlug || shiurSlug === 'general') return '/cuaderno';
  const enSala=urlDeSlug(shiurSlug)
  if(enSala)return enSala
  if(anchor?.section===seccionMesa)return '/fuentes?estudio='+encodeURIComponent(shiurSlug)
  if (shiurSlug.startsWith('rashi-')) {
    const id=shiurSlug.slice(6)
    return /^[a-zA-Z0-9]{22}$/.test(id)?'/rashi?episodio='+id:'/rashi'
  }
  if (anchor?.page) {
    return `/lector/${shiurSlug}?pagina=${anchor.page}`;
  }
  if (anchor?.mode === 'guide' || anchor?.section) {
    return `/lector/${shiurSlug}?vista=guia`+(anchor.section?"&seccion="+encodeURIComponent(anchor.section):"");
  }
  if (anchor?.mode === 'split') {
    return `/lector/${shiurSlug}?vista=dividida`;
  }
  return `/shiur/${shiurSlug}`;
}

export function buildNotebookMarkdownExport(params: {
  studentName?: string;
  notes: LocalStudyNote[];
  bookmarks: LocalBookmark[];
  checkpoints: LocalShiurCheckpoint[];
  shiurTitlesBySlug?: Record<string, string>;
  exportedAt?: Date;
}): string {
  const date = params.exportedAt || new Date();
  const dateStr = date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const lines: string[] = [
    '# Mi Cuaderno de Estudio — Beit LaAmim',
    '',
    params.studentName ? `**Estudiante:** ${params.studentName}` : '**Espacio personal del Beit Midrash**',
    `**Exportado el:** ${dateStr}`,
    '',
    '---',
    '',
  ];

  lines.push(`## Mis notas y párrafos destacados (${params.notes.length})`, '');
  if (params.notes.length === 0) {
    lines.push('_Aún no hay notas registradas._', '');
  } else {
    for (const note of params.notes) {
      const parsed = parseStructuredNote(note.content);
      const anchorLabel = formatAnchorLabel(parsed.anchor);
      const noteDate = new Date(note.updatedAtMs).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });

      lines.push(`### ${note.shiurTitle}`);
      const metaParts = [noteDate];
      if (parsed.cuaderno) metaParts.push(`Cuaderno: ${parsed.cuaderno}`);
      if (anchorLabel) metaParts.push(anchorLabel);
      if (parsed.tags.length > 0) metaParts.push(parsed.tags.map((t) => `#${t}`).join(' '));
      lines.push(`_${metaParts.join(' · ')}_`, '');

      if (parsed.quote) {
        lines.push(`> «${parsed.quote}»`, '');
      }
      if (parsed.foto) lines.push('_(Foto pegada en el cuaderno)_', '');
      if (parsed.body) {
        lines.push(parsed.body, '');
      }
      lines.push('---', '');
    }
  }

  const completedCheckpoints = params.checkpoints.filter(
    (c) => c.completed || c.reflection.trim().length > 0
  );
  if (completedCheckpoints.length > 0) {
    lines.push(`## Reflexiones por estudio (${completedCheckpoints.length})`, '');
    for (const cp of completedCheckpoints) {
      const title = params.shiurTitlesBySlug?.[cp.shiurSlug] || cp.shiurSlug;
      lines.push(`### ${title}`);
      lines.push(`Estado: ${cp.completed ? 'Completado' : 'En progreso'}`, '');
      if (cp.reflection.trim()) {
        lines.push(cp.reflection.trim(), '');
      }
    }
    lines.push('---', '');
  }

  if (params.bookmarks.length > 0) {
    lines.push(`## Marcadores guardados (${params.bookmarks.length})`, '');
    for (const bm of params.bookmarks) {
      lines.push(`- **${bm.title}** (${bm.category})`);
    }
    lines.push('');
  }

  lines.push('_Beit LaAmim · La tradición judía estudiada y comprendida._');
  return lines.join('\n');
}
