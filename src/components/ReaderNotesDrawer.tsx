import {Headphones} from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  Edit3,
  FileText,
  NotebookPen,
  Search,
  Send,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useStudy } from '../contexts/StudyContext';
import {
  formatAnchorLabel,
  normalizeTag,
  parseStructuredNote,
  PRESET_NOTE_TAGS,
  serializeStructuredNote,
  type NoteAnchor,
} from '../utils/noteMetadata';
import { normalizeSearchQuery } from '../utils/searchHighlight';
import HighlightText from './HighlightText';

interface ReaderNotesDrawerProps {
  open: boolean;
  onClose: () => void;
  shiurSlug: string;
  shiurTitle: string;
  defaultAnchor?: NoteAnchor;
  prefilledQuote?: string;
  onClearPrefilledQuote?: () => void;
  onAudio?:()=>void;
  onJumpToPage?: (page: number) => void;
  theme?: 'light' | 'sepia' | 'dark';
}

export default function ReaderNotesDrawer({
  open,
  onClose,
  shiurSlug,
  shiurTitle,
  defaultAnchor,
  prefilledQuote,
  onClearPrefilledQuote,
  onAudio,onJumpToPage,
  theme = 'light',
}: ReaderNotesDrawerProps) {
  const { notes, saveNote, deleteNote } = useStudy();
  const [draft, setDraft] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [attachAnchor, setAttachAnchor] = useState(true);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingQuote, setEditingQuote] = useState<string | undefined>(undefined);
  const [editingAnchor, setEditingAnchor] = useState<NoteAnchor | undefined>(undefined);
  const [drawerQuery, setDrawerQuery] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const activeQuote = editingNoteId ? editingQuote : prefilledQuote;
  const activeAnchor = editingNoteId ? editingAnchor : attachAnchor ? defaultAnchor : undefined;
  const activeAnchorText = formatAnchorLabel(activeAnchor);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (prefilledQuote && !editingNoteId) {
      setSelectedTags((prev) => (prev.includes('Destacado') ? prev : ['Destacado', ...prev]));
    }
  }, [prefilledQuote, editingNoteId]);

  const shiurNotes = useMemo(() => {
    const mine = notes
      .filter((n) => n.shiurSlug === shiurSlug)
      .map((note) => ({
        note,
        parsed: parseStructuredNote(note.content),
      }));

    const q = normalizeSearchQuery(drawerQuery);
    if (!q) return mine;

    return mine.filter(({ parsed }) => {
      const hay = normalizeSearchQuery(
        `${parsed.body} ${parsed.quote || ''} ${parsed.tags.join(' ')} ${formatAnchorLabel(parsed.anchor)}`
      );
      return hay.includes(q);
    });
  }, [notes, shiurSlug, drawerQuery]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.some((t) => t.toLowerCase() === tag.toLowerCase())
        ? prev.filter((t) => t.toLowerCase() !== tag.toLowerCase())
        : [...prev, tag].slice(0, 6)
    );
  };

  const handleAddCustomTag = () => {
    const clean = normalizeTag(customTag);
    if (!clean) return;
    if (!selectedTags.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      setSelectedTags((prev) => [...prev, clean].slice(0, 6));
    }
    setCustomTag('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() && !activeQuote) return;

    const finalTags = customTag.trim()
      ? [...selectedTags, normalizeTag(customTag)]
      : selectedTags;

    const serialized = serializeStructuredNote({
      body: draft.trim(),
      quote: activeQuote,
      tags: finalTags,
      anchor: activeAnchor,
      // Al editar aquí, la nota no pierde su cuaderno ni su foto.
      ...(({cuaderno,foto})=>({cuaderno,foto}))(parseStructuredNote(notes.find((n) => n.id === editingNoteId)?.content || '')),
    });

    await saveNote({
      id: editingNoteId || undefined,
      shiurSlug,
      shiurTitle,
      content: serialized,
    });

    setDraft('');
    setSelectedTags([]);
    setCustomTag('');
    setEditingNoteId(null);
    setEditingQuote(undefined);
    setEditingAnchor(undefined);
    onClearPrefilledQuote?.();
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const isDark = theme === 'dark';
  const isSepia = theme === 'sepia';

  const panelClass = isDark
    ? 'bg-[#121A24] text-[#F2EFE8] border-white/15'
    : isSepia
      ? 'bg-[#F4ECD8] text-[#2C2416] border-[#2C2416]/20'
      : 'bg-warmwhite text-navy border-navy/15';

  const headerClass = isDark
    ? 'bg-[#0E1620] border-white/10'
    : isSepia
      ? 'bg-[#EFE5CC] border-[#2C2416]/15'
      : 'bg-ivory/80 border-navy/10';

  const cardClass = isDark
    ? 'bg-[#182332] border-white/10'
    : isSepia
      ? 'bg-[#EAE0C5] border-[#2C2416]/15'
      : 'bg-white border-navy/10';

  const borderClass = isDark
    ? 'border-white/15'
    : isSepia
      ? 'border-[#2C2416]/20'
      : 'border-navy/15';

  const mutedClass = isDark
    ? 'text-[#B3BDC9]'
    : isSepia
      ? 'text-[#6A5A42]'
      : 'text-elegantgray';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Notas de estudio de ${shiurTitle}`}
          data-testid="reader-notes-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-xs flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.aside
            initial={{ x: 380 }}
            animate={{ x: 0 }}
            exit={{ x: 380 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full max-w-md h-full shadow-2xl border-l flex flex-col overflow-hidden ${panelClass}`}
          >
            {/* Header */}
            <div className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${headerClass}`}>
              <div className="min-w-0">
                <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro block">
                  Cuaderno lateral · Estudio activo
                </span>
                <h2 className="font-serif text-xl leading-tight truncate">{shiurTitle}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar panel lateral de notas"
                className="p-2 rounded-full hover:bg-current/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-grow overflow-y-auto px-5 py-5 space-y-6">
              <div className="flex items-center justify-between gap-3 flex-wrap text-xs">
               {onAudio&&<button className="flex items-center gap-2 border border-gold/60 rounded-full py-3 px-4" type="button" onClick={onAudio}><Headphones size={17}/>Escuchar mientras leo</button>}
               <NavLink className="underline underline-offset-4" to="/parasha-y-glosario?tab=glosario">Glosario hebreo</NavLink>
              </div>
              {/* Composer */}
              <form onSubmit={handleSubmit} className={`p-4 rounded-2xl border space-y-3.5 ${cardClass}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-rotulo font-bold uppercase tracking-rotulo text-oro inline-flex items-center gap-1.5">
                    <NotebookPen className="w-3.5 h-3.5" />
                    {editingNoteId ? 'Editando apunte' : 'Nuevo apunte anclado'}
                  </span>
                  {defaultAnchor && !editingNoteId && (
                    <label className="inline-flex items-center gap-1.5 text-rotulo cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={attachAnchor}
                        onChange={(e) => setAttachAnchor(e.target.checked)}
                        className="accent-gold cursor-pointer"
                      />
                      <span className={mutedClass}>Anclar ubicación</span>
                    </label>
                  )}
                </div>

                {/* Automatic Page / Section Anchor */}
                {activeAnchorText && (
                  <div
                    data-testid="drawer-active-anchor"
                    className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg border ${borderClass} ${
                      isDark ? 'bg-white/5' : 'bg-gold/10'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-oro shrink-0" />
                    <span className="truncate font-medium">Anclado a: {activeAnchorText}</span>
                  </div>
                )}

                {/* Quoted Highlight Excerpt (when triggered from a Guide paragraph) */}
                {activeQuote && (
                  <div className={`p-3 rounded-lg border text-xs italic space-y-1.5 ${borderClass}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-rotulo not-italic font-bold uppercase tracking-rotulo text-oro">
                        Párrafo citado
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (editingNoteId) setEditingQuote(undefined);
                          else onClearPrefilledQuote?.();
                        }}
                        aria-label="Quitar cita adjunta"
                        className="p-0.5 hover:text-oro cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="line-clamp-3 leading-relaxed">«{activeQuote}»</p>
                  </div>
                )}

                <label htmlFor="drawer-note-input" className="sr-only">
                  Escribe tu apunte de estudio
                </label>
                <textarea
                  id="drawer-note-input"
                  rows={4}
                  maxLength={3200}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Escribe tus reflexiones, dudas o conexiones con otras fuentes..."
                  className={`w-full rounded-xl border p-3 text-sm font-light focus:outline-none focus:border-gold bg-transparent resize-y ${borderClass}`}
                />

                {/* Tag Picker */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Etiquetas del apunte">
                    {PRESET_NOTE_TAGS.map((tag) => {
                      const active = selectedTags.some(
                        (t) => t.toLowerCase() === tag.toLowerCase()
                      );
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          aria-pressed={active}
                          className={`px-2.5 py-1 text-rotulo font-bold uppercase tracking-rotulo rounded border transition-colors cursor-pointer ${
                            active
                              ? 'bg-gold text-navy border-gold'
                              : `${borderClass} opacity-75 hover:opacity-100 hover:border-gold`
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className={`flex-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${borderClass}`}>
                      <Tag className="w-3 h-3 text-oro shrink-0" />
                      <input
                        type="text"
                        value={customTag}
                        onChange={(e) => setCustomTag(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomTag();
                          }
                        }}
                        placeholder="Etiqueta personalizada..."
                        aria-label="Agregar etiqueta personalizada"
                        className="w-full bg-transparent text-xs focus:outline-none placeholder:opacity-55"
                      />
                    </div>
                    {customTag.trim() && (
                      <button
                        type="button"
                        onClick={handleAddCustomTag}
                        className={`px-2.5 py-1.5 rounded-lg border text-rotulo font-bold uppercase tracking-rotulo cursor-pointer hover:border-gold hover:text-oro ${borderClass}`}
                      >
                        Añadir
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-navy text-warmwhite px-4 py-2 text-rotulo font-bold uppercase tracking-rotulo rounded-lg hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {editingNoteId ? 'Actualizar' : 'Guardar apunte'}
                    </button>
                    {editingNoteId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNoteId(null);
                          setEditingQuote(undefined);
                          setEditingAnchor(undefined);
                          setDraft('');
                          setSelectedTags([]);
                        }}
                        className={`text-xs hover:text-oro cursor-pointer ${mutedClass}`}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                  {savedToast && (
                    <span className="inline-flex items-center gap-1 text-xs text-oro font-medium">
                      <Check className="w-3.5 h-3.5" /> Guardado
                    </span>
                  )}
                </div>
              </form>

              {/* Saved Notes for this Study */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-rotulo font-bold uppercase tracking-rotulo text-oro">
                    Apuntes de este estudio ({shiurNotes.length})
                  </h3>
                </div>

                {notes.some((n) => n.shiurSlug === shiurSlug) && (
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${borderClass}`}>
                    <Search className="w-3.5 h-3.5 text-oro shrink-0" />
                    <input
                      type="search"
                      value={drawerQuery}
                      onChange={(e) => setDrawerQuery(e.target.value)}
                      placeholder="Buscar en mis apuntes de este estudio..."
                      aria-label="Buscar en mis apuntes de este estudio"
                      className="flex-1 bg-transparent text-xs focus:outline-none placeholder:opacity-55"
                    />
                    {drawerQuery && (
                      <button
                        type="button"
                        onClick={() => setDrawerQuery('')}
                        aria-label="Limpiar búsqueda de apuntes"
                        className="p-0.5 hover:text-oro cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                {shiurNotes.length === 0 ? (
                  <div className={`p-6 rounded-2xl border text-center space-y-2 ${cardClass}`}>
                    <Bookmark className="w-6 h-6 text-oro/60 mx-auto" />
                    <p className={`text-xs font-light leading-relaxed ${mutedClass}`}>
                      {drawerQuery
                        ? `Sin apuntes que coincidan con «${drawerQuery}».`
                        : 'Aún no hay apuntes para este estudio. Tus notas aquí se sincronizan con Mi Cuaderno.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {shiurNotes.map(({ note, parsed }) => {
                      const anchorText = formatAnchorLabel(parsed.anchor);
                      return (
                        <article
                          key={note.id}
                          className={`p-4 rounded-xl border space-y-2.5 ${cardClass}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 space-y-1 min-w-0">
                              {parsed.anchor?.page && onJumpToPage ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onJumpToPage(parsed.anchor!.page!);
                                    onClose();
                                  }}
                                  className="inline-flex items-center gap-1.5 max-w-full text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline cursor-pointer text-left"
                                >
                                  <FileText className="w-3 h-3 shrink-0" />
                                  <span className="truncate">Ir a {anchorText}</span>
                                </button>
                              ) : anchorText ? (
                                <p className="text-rotulo font-bold uppercase tracking-rotulo text-oro truncate">
                                  {anchorText}
                                </p>
                              ) : null}

                              {parsed.tags.length > 0 && (
                                <p className={`text-rotulo font-medium ${mutedClass}`}>
                                  {parsed.tags.join(' · ')}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNoteId(note.id);
                                  setDraft(parsed.body);
                                  setSelectedTags(parsed.tags);
                                  setEditingQuote(parsed.quote);
                                  setEditingAnchor(parsed.anchor);
                                }}
                                aria-label="Editar apunte"
                                className={`p-1.5 rounded hover:text-oro cursor-pointer ${mutedClass}`}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deleteNote(note.id)}
                                aria-label="Eliminar apunte"
                                className={`p-1.5 rounded hover:text-oro cursor-pointer ${mutedClass}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {parsed.quote && (
                            <blockquote className={`text-xs italic leading-relaxed px-3 py-2 rounded-lg border ${borderClass}`}>
                              «<HighlightText text={parsed.quote} query={drawerQuery} />»
                            </blockquote>
                          )}

                          {parsed.body && (
                            <p className="text-xs sm:text-sm font-light leading-relaxed whitespace-pre-wrap">
                              <HighlightText text={parsed.body} query={drawerQuery} />
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Link */}
            <div className={`px-5 py-3.5 border-t flex items-center justify-between ${headerClass}`}>
              <NavLink
                to="/cuaderno"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-rotulo font-bold uppercase tracking-rotulo text-oro hover:underline"
              >
                Abrir Mi Cuaderno completo <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
