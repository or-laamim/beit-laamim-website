// Verbatim constraints synchronized with firebase-blueprint.json & firestore.rules
export const BLUEPRINT_LIMITS = {
  maxIdLength: 128,
  maxDisplayNameLength: 120,
  maxPhotoUrlLength: 500,
  maxPathSlugLength: 100,
  maxShiurSlugLength: 120,
  maxTitleLength: 220,
  maxCategoryLength: 80,
  maxNoteContentLength: 4000,
  maxReflectionLength: 3000,
  maxCompletedModules: 30,
  maxCompletedPrompts: 10,
  idPattern: /^[a-zA-Z0-9_-]+$/,
} as const;

export interface LocalBookmark {
  shiurSlug: string;
  title: string;
  category: string;
  createdAtMs: number;
}

export interface LocalStudyNote {
  id: string;
  shiurSlug: string;
  shiurTitle: string;
  content: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface LocalShiurCheckpoint {
  shiurSlug: string;
  completedPrompts: string[];
  reflection: string;
  completed: boolean;
  updatedAtMs: number;
}

export interface LocalHistoryEntry {
  shiurSlug: string;
  title: string;
  category: string;
  mode: 'shiur' | 'lector' | 'split';
  visitedAtMs: number;
}

export interface StudyWorkspaceState {
  pathProgress: Record<string, string[]>;
  bookmarks: Record<string, LocalBookmark>;
  notes: LocalStudyNote[];
  checkpoints: Record<string, LocalShiurCheckpoint>;
  history: LocalHistoryEntry[];
}

export const EMPTY_STUDY_STATE: StudyWorkspaceState = {
  pathProgress: {},
  bookmarks: {},
  notes: [],
  checkpoints: {},
  history: [],
};

export function sanitizeSlug(value: string, maxLen: number = BLUEPRINT_LIMITS.maxShiurSlugLength): string {
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, maxLen);
  return cleaned || 'estudio';
}

export function isValidFirestoreId(value: string, maxLen: number = BLUEPRINT_LIMITS.maxIdLength): boolean {
  return value.length >= 1 && value.length <= maxLen && BLUEPRINT_LIMITS.idPattern.test(value);
}

export function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export function sanitizeStringList(items: string[], maxItems: number): string[] {
  const unique = Array.from(
    new Set(items.filter((v): v is string => typeof v === 'string' && v.trim().length > 0))
  );
  return unique.slice(0, maxItems);
}

export function sanitizeNoteContent(content: string): string {
  return clampString(content, BLUEPRINT_LIMITS.maxNoteContentLength);
}

export function sanitizeReflection(reflection: string): string {
  return clampString(reflection, BLUEPRINT_LIMITS.maxReflectionLength);
}

/**
 * Deterministically merges guest local study state with cloud study state upon sign-in,
 * preserving union of path progress/bookmarks/notes and keeping the most recent history/checkpoints.
 */
export function mergeStudyStates(
  local: StudyWorkspaceState,
  cloud: StudyWorkspaceState
): StudyWorkspaceState {
  // 1. Merge pathProgress (union per path, capped at maxCompletedModules)
  const mergedPaths: Record<string, string[]> = { ...cloud.pathProgress };
  for (const [slug, localMods] of Object.entries(local.pathProgress)) {
    const existing = mergedPaths[slug] || [];
    mergedPaths[slug] = sanitizeStringList(
      [...existing, ...localMods],
      BLUEPRINT_LIMITS.maxCompletedModules
    );
  }

  // 2. Merge bookmarks (union by slug, cloud takes precedence on conflict)
  const mergedBookmarks: Record<string, LocalBookmark> = {
    ...local.bookmarks,
    ...cloud.bookmarks,
  };

  // 3. Merge notes (dedupe by ID, newest updatedAtMs wins)
  const notesMap = new Map<string, LocalStudyNote>();
  for (const n of [...local.notes, ...cloud.notes]) {
    const prev = notesMap.get(n.id);
    if (!prev || n.updatedAtMs >= prev.updatedAtMs) {
      notesMap.set(n.id, n);
    }
  }
  const mergedNotes = Array.from(notesMap.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);

  // 4. Merge checkpoints (newest updatedAtMs wins, union of prompts)
  const mergedCheckpoints: Record<string, LocalShiurCheckpoint> = { ...local.checkpoints };
  for (const [slug, cp] of Object.entries(cloud.checkpoints)) {
    const prev = mergedCheckpoints[slug];
    if (!prev) {
      mergedCheckpoints[slug] = cp;
    } else {
      const newer = cp.updatedAtMs >= prev.updatedAtMs ? cp : prev;
      mergedCheckpoints[slug] = {
        ...newer,
        completedPrompts: sanitizeStringList(
          [...prev.completedPrompts, ...cp.completedPrompts],
          BLUEPRINT_LIMITS.maxCompletedPrompts
        ),
        completed: prev.completed || cp.completed,
      };
    }
  }

  // 5. Merge history (dedupe by shiurSlug, newest visitedAtMs wins, sorted desc, cap 20)
  const historyMap = new Map<string, LocalHistoryEntry>();
  for (const h of [...local.history, ...cloud.history]) {
    const prev = historyMap.get(h.shiurSlug);
    if (!prev || h.visitedAtMs >= prev.visitedAtMs) {
      historyMap.set(h.shiurSlug, h);
    }
  }
  const mergedHistory = Array.from(historyMap.values())
    .sort((a, b) => b.visitedAtMs - a.visitedAtMs)
    .slice(0, 20);

  return {
    pathProgress: mergedPaths,
    bookmarks: mergedBookmarks,
    notes: mergedNotes,
    checkpoints: mergedCheckpoints,
    history: mergedHistory,
  };
}
