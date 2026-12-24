import {serializeStructuredNote} from '../utils/noteMetadata'
import {SHIURIM_DATA} from '../data'
import {originales,getFolioDocKey} from '../utils/folios'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import type { QuerySnapshot } from 'firebase/firestore';
import {
  BLUEPRINT_LIMITS,
  clampString,
  EMPTY_STUDY_STATE,
  mergeStudyStates,
  sanitizeNoteContent,
  sanitizeReflection,
  sanitizeSlug,
  sanitizeStringList,
  type LocalBookmark,
  type LocalHistoryEntry,
  type LocalShiurCheckpoint,
  type LocalStudyNote,
  type StudyWorkspaceState,
} from '../utils/studyValidation';
import {
  clampWeeklyGoal,
  computeStudyRhythm,
  DEFAULT_RHYTHM_PREFS,
  normalizeStudyDates,
  toLocalIsoDate,
  type StudyRhythmPrefs,
  type StudyRhythmSummary,
} from '../utils/studyRhythm';

type Nube = typeof import('../nube');
/** Disponible solo cuando hay una cuenta; las funciones que la usan exigen `user`. */
let nube!: Nube;
const avisarError = () => window.dispatchEvent(new Event('beit:sync-error'));
function haySesion() {
  try {
    return Object.keys(sessionStorage).some((k) => k.startsWith('firebase:authUser'));
  } catch {
    return false;
  }
}

const LOCAL_STORAGE_KEY = 'beitlaamim_study_state_v2';
const LEGACY_PATH_STORAGE_KEY = 'beitlaamim_path_progress';
const RHYTHM_STORAGE_KEY = 'beitlaamim_study_rhythm_v1';

function readRhythmPrefs(uid=""): StudyRhythmPrefs {
  try {
    const raw = localStorage.getItem(RHYTHM_STORAGE_KEY+uid);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyRhythmPrefs>;
      return {
        weeklyGoalDays: clampWeeklyGoal(parsed.weeklyGoalDays ?? DEFAULT_RHYTHM_PREFS.weeklyGoalDays),
        studyDates: normalizeStudyDates(Array.isArray(parsed.studyDates) ? parsed.studyDates : []),
      };
    }
  } catch {
    // Ignore storage parse failures
  }
  return DEFAULT_RHYTHM_PREFS;
}

function writeRhythmPrefs(prefs: StudyRhythmPrefs,uid="") {
  try {
    localStorage.setItem(RHYTHM_STORAGE_KEY+uid, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

function toMillis(value: unknown): number {
  if (value && typeof (value as { toMillis?: unknown }).toMillis === 'function') {
    return (value as { toMillis: () => number }).toMillis();
  }
  if (typeof value === 'number') return value;
  return Date.now();
}

// Import old notes once without removing the original keys, even on storage failure.
function guestState(){
 const state=readLocalState()
 try{
  if(localStorage.getItem('beit.importado.v05'))return state
  const notes=[...state.notes]
  for(const item of SHIURIM_DATA){
    const end=originales[getFolioDocKey(item.pdf_url)||'']||0
    for(let page=0;page<=end;page++){
      const body=localStorage.getItem('beit.notas.'+item.slug+(page?'.p'+page:''))
      const id='v05-'+item.slug+'-'+page
      if(!body?.trim()||notes.some(n=>n.id===id))continue
      notes.push({id,shiurSlug:item.slug,shiurTitle:item.title,createdAtMs:Date.now(),updatedAtMs:Date.now(),content:serializeStructuredNote({body,anchor:page?{page,mode:'pdf'}:undefined})})
    }
  }
  const next={...state,notes}
  localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(next))
  localStorage.setItem('beit.importado.v05','1')
  return next
 }catch{return state}
}

function readLocalState(): StudyWorkspaceState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyWorkspaceState>;
      return {
        pathProgress: parsed.pathProgress || {},
        bookmarks: parsed.bookmarks || {},
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        checkpoints: parsed.checkpoints || {},
        history: Array.isArray(parsed.history) ? parsed.history : [],
      };
    }

    // Migrate legacy path progress seamlessly
    const legacyRaw = localStorage.getItem(LEGACY_PATH_STORAGE_KEY);
    if (legacyRaw) {
      const legacyPaths = JSON.parse(legacyRaw) as Record<string, string[]>;
      return {
        ...EMPTY_STUDY_STATE,
        pathProgress: legacyPaths || {},
      };
    }
  } catch {
    // Ignore storage parse failures
  }
  return EMPTY_STUDY_STATE;
}

function writeLocalState(state: StudyWorkspaceState) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(LEGACY_PATH_STORAGE_KEY, JSON.stringify(state.pathProgress));
  } catch {
    queueMicrotask(()=>window.dispatchEvent(new Event('beit:storage-error')))
  }
}

interface StudyContextValue {
  user: User | null;
  authReady: boolean;
  isSyncing: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  pathProgress: Record<string, string[]>;
  bookmarks: Record<string, LocalBookmark>;
  notes: LocalStudyNote[];
  checkpoints: Record<string, LocalShiurCheckpoint>;
  history: LocalHistoryEntry[];
  rhythm: StudyRhythmSummary;
  setWeeklyGoalDays: (days: number) => void;
  logStudyToday: () => void;
  togglePathModule: (pathSlug: string, moduleId: string) => Promise<void>;
  resetPathProgress: (pathSlug: string) => Promise<void>;
  isBookmarked: (shiurSlug: string) => boolean;
  toggleBookmark: (item: { slug: string; title: string; category: string }) => Promise<void>;
  saveNote: (payload: {
    id?: string;
    shiurSlug: string;
    shiurTitle: string;
    content: string;
  }) => Promise<boolean>;
  deleteNote: (noteId: string) => Promise<void>;
  saveCheckpoint: (payload: {
    shiurSlug: string;
    completedPrompts: string[];
    reflection: string;
    completed: boolean;
  }) => Promise<void>;
  recordVisit: (payload: {
    shiurSlug: string;
    title: string;
    category: string;
    mode: 'shiur' | 'lector' | 'split';
  }) => Promise<void>;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(() => !haySesion());
  const conexion = useRef<Promise<void> | null>(null);

  const conectar = useCallback(() => {
    conexion.current ??= import('../nube')
      .then((modulo) => {
        nube = modulo;
        return new Promise<void>((listo) => {
          const seguir = (value: User | null) => {
            setUser(value);
            setAuthReady(true);
            listo();
          };
          modulo.onAuthStateChanged(modulo.auth, seguir, () => seguir(null));
        });
      })
      .catch((error) => {
        conexion.current = null;
        setAuthReady(true);
        throw error;
      });
    return conexion.current;
  }, []);

  useEffect(() => {
    if (haySesion()) conectar().catch(() => undefined);
  }, [conectar]);

  if (!authReady) {
    return (
      <div className="min-h-screen bg-ivory grid place-items-center" role="status">
        Abriendo tu cuaderno…
      </div>
    );
  }
  return (
    <Workspace key={user?.uid || 'guest'} user={user} conectar={conectar}>
      {children}
    </Workspace>
  );
}

function Workspace({ children, user, conectar }: { children: ReactNode; user: User | null; conectar: () => Promise<void> }) {
  const authReady = true;
  const [isSyncing, setIsSyncing] = useState(!!user);
  const [authError, setAuthError] = useState<string | null>(null);
  const [state, setState] = useState<StudyWorkspaceState>(() => user?EMPTY_STUDY_STATE:guestState());
  const [rhythmPrefs, setRhythmPrefs] = useState<StudyRhythmPrefs>(() => readRhythmPrefs(user?.uid));

  const stateRef = useRef(state);
  stateRef.current = state;

  const logStudyToday = useCallback(() => {
    const today = toLocalIsoDate(new Date());
    setRhythmPrefs((prev) => {
      if (prev.studyDates.includes(today)) return prev;
      const next: StudyRhythmPrefs = {
        ...prev,
        studyDates: normalizeStudyDates([...prev.studyDates, today]),
      };
      writeRhythmPrefs(next,user?.uid);
      return next;
    });
  }, []);

  const setWeeklyGoalDays = useCallback((days: number) => {
    const clamped = clampWeeklyGoal(days);
    setRhythmPrefs((prev) => {
      const next: StudyRhythmPrefs = { ...prev, weeklyGoalDays: clamped };
      writeRhythmPrefs(next,user?.uid);
      return next;
    });
  }, []);

  const rhythm = useMemo<StudyRhythmSummary>(() => {
    // Combine explicitly logged dates with dates derived from history, notes, and checkpoints
    const derived: string[] = [...rhythmPrefs.studyDates];
    for (const h of state.history) {
      if (h.visitedAtMs) derived.push(toLocalIsoDate(new Date(h.visitedAtMs)));
    }
    for (const n of state.notes) {
      if (n.updatedAtMs) derived.push(toLocalIsoDate(new Date(n.updatedAtMs)));
    }
    for (const c of Object.values(state.checkpoints) as LocalShiurCheckpoint[]) {
      if (c.updatedAtMs) derived.push(toLocalIsoDate(new Date(c.updatedAtMs)));
    }
    return computeStudyRhythm({
      weeklyGoalDays: rhythmPrefs.weeklyGoalDays,
      studyDates: derived,
    });
  }, [rhythmPrefs, state.checkpoints, state.history, state.notes]);

  const profileEnsuredRef = useRef<string | null>(null);

  const ensureUserProfile = useCallback(async (currentUser: User) => {
    if (profileEnsuredRef.current === currentUser.uid) return;
    const profileRef = nube.doc(nube.db, 'users', currentUser.uid);
    try {
      const snap = await nube.getDoc(profileRef);
      const displayName = clampString(
        currentUser.displayName || 'Estudiante Beit LaAmim',
        BLUEPRINT_LIMITS.maxDisplayNameLength
      );
      const photoURL = currentUser.photoURL
        ? clampString(currentUser.photoURL, BLUEPRINT_LIMITS.maxPhotoUrlLength)
        : '';

      if (!snap.exists()) {
        await nube.setDoc(profileRef, {
          uid: currentUser.uid,
          displayName,
          ...(photoURL ? { photoURL } : {}),
          createdAt: nube.serverTimestamp(),
          updatedAt: nube.serverTimestamp(),
        });
      }
      profileEnsuredRef.current = currentUser.uid;
    } catch {
      avisarError();
    }
  }, []);

  useEffect(()=>{
    const fail=()=>setAuthError('Hay cambios sin confirmar en la nube. Conserva una copia de tus notas antes de salir.')
    const full=()=>setAuthError('No se pudo guardar en este dispositivo. Exporta tu cuaderno antes de cerrar la página.')
    window.addEventListener('beit:sync-error',fail)
    window.addEventListener('beit:storage-error',full)
    const stop:Array<()=>void>=[]
    if(user?.emailVerified){
      const uid=user.uid
      void ensureUserProfile(user)
      const waiting=new Set(['pathProgress','bookmarks','notes','checkpoints','history'])
      function watch(key:keyof StudyWorkspaceState,apply:(snap:QuerySnapshot,cloudState:StudyWorkspaceState)=>void){
        stop.push(nube.onSnapshot(nube.query(nube.collection(nube.db,'users/'+uid+'/'+key),nube.where('uid','==',uid)), {includeMetadataChanges:true},snap=>{
          if(nube.auth.currentUser?.uid!==uid)return
          if(snap.metadata.fromCache||snap.metadata.hasPendingWrites){
            waiting.add(key);setIsSyncing(true);return
          }
          const cloudState:StudyWorkspaceState={pathProgress:{},bookmarks:{},notes:[],checkpoints:{},history:[]}
          apply(snap,cloudState)
          cloudState.notes.sort((a,b)=>b.updatedAtMs-a.updatedAtMs)
          cloudState.history.sort((a,b)=>b.visitedAtMs-a.visitedAtMs)
          setState(prev=>({...prev,[key]:cloudState[key]}))
          waiting.delete(key);setIsSyncing(waiting.size>0)
        },()=>{setIsSyncing(false);fail()}))
      }
      watch('pathProgress',(snap,cloudState)=>{
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.pathSlug === 'string' && Array.isArray(data.completedModules)) {
            cloudState.pathProgress[data.pathSlug] = data.completedModules;
          }
        });
      })
      watch('bookmarks',(snap,cloudState)=>{
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.shiurSlug === 'string') {
            cloudState.bookmarks[data.shiurSlug] = {
              shiurSlug: data.shiurSlug,
              title: String(data.title || ''),
              category: String(data.category || ''),
              createdAtMs: toMillis(data.createdAt),
            };
          }
        });
      })
      watch('notes',(snap,cloudState)=>{
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          cloudState.notes.push({
            id: docSnap.id,
            shiurSlug: String(data.shiurSlug || ''),
            shiurTitle: String(data.shiurTitle || ''),
            content: String(data.content || ''),
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt),
          });
        });
      })
      watch('checkpoints',(snap,cloudState)=>{
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.shiurSlug === 'string') {
            cloudState.checkpoints[data.shiurSlug] = {
              shiurSlug: data.shiurSlug,
              completedPrompts: Array.isArray(data.completedPrompts) ? data.completedPrompts : [],
              reflection: String(data.reflection || ''),
              completed: Boolean(data.completed),
              updatedAtMs: toMillis(data.updatedAt),
            };
          }
        });
      })
      watch('history',(snap,cloudState)=>{
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.shiurSlug === 'string') {
            cloudState.history.push({
              shiurSlug: data.shiurSlug,
              title: String(data.title || ''),
              category: String(data.category || ''),
              mode:
                data.mode === 'lector' || data.mode === 'split' ? data.mode : 'shiur',
              visitedAtMs: toMillis(data.visitedAt),
            });
          }
        });
      })
    }else if(user){setIsSyncing(false);setAuthError('Para sincronizar necesitas una cuenta verificada.')}
    return ()=>{stop.forEach(fn=>fn());window.removeEventListener('beit:sync-error',fail);window.removeEventListener('beit:storage-error',full)}
  },[user,ensureUserProfile])

  const updateState = useCallback((updater: (prev: StudyWorkspaceState) => StudyWorkspaceState) => {
    setState((prev) => {
      const next = updater(prev);
      if(!user)writeLocalState(next);
      return next;
    });
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await conectar();
      await nube.entrarConGoogle();
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setAuthError(
          code==='auth/unauthorized-domain'?'El acceso de Google aún no está habilitado en este dominio. Puedes seguir usando el cuaderno local.':'No pudimos abrir el inicio de sesión con Google. Verifica que las ventanas emergentes estén permitidas.'
        );
      }
    }
  }, [conectar]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await nube.salir();
  }, []);

  const togglePathModule = useCallback(
    async (pathSlug: string, moduleId: string) => {
      const safeSlug = sanitizeSlug(pathSlug, BLUEPRINT_LIMITS.maxPathSlugLength);
      const current = stateRef.current.pathProgress[safeSlug] || [];
      const exists = current.includes(moduleId);
      const nextModules = sanitizeStringList(
        exists ? current.filter((id) => id !== moduleId) : [...current, moduleId],
        BLUEPRINT_LIMITS.maxCompletedModules
      );

      updateState((prev) => ({
        ...prev,
        pathProgress: { ...prev.pathProgress, [safeSlug]: nextModules },
      }));

      if (user?.emailVerified) {
        try {
          await ensureUserProfile(user);
          const ref = nube.doc(nube.db, `users/${user.uid}/pathProgress`, safeSlug);
          const snap = await nube.getDoc(ref);
          if (snap.exists()) {
            await nube.updateDoc(ref, {
              completedModules: nextModules,
              updatedAt: nube.serverTimestamp(),
            });
          } else {
            await nube.setDoc(ref, {
              uid: user.uid,
              pathSlug: safeSlug,
              completedModules: nextModules,
              updatedAt: nube.serverTimestamp(),
            });
          }
        } catch {
          avisarError();
        }
      }
    },
    [ensureUserProfile, updateState, user]
  );

  const resetPathProgress = useCallback(
    async (pathSlug: string) => {
      const safeSlug = sanitizeSlug(pathSlug, BLUEPRINT_LIMITS.maxPathSlugLength);
      updateState((prev) => ({
        ...prev,
        pathProgress: { ...prev.pathProgress, [safeSlug]: [] },
      }));

      if (user?.emailVerified) {
        try {
          await ensureUserProfile(user);
          const ref = nube.doc(nube.db, `users/${user.uid}/pathProgress`, safeSlug);
          const snap = await nube.getDoc(ref);
          if (snap.exists()) {
            await nube.updateDoc(ref, {
              completedModules: [],
              updatedAt: nube.serverTimestamp(),
            });
          }
        } catch {
          avisarError();
        }
      }
    },
    [ensureUserProfile, updateState, user]
  );

  const isBookmarked = useCallback(
    (shiurSlug: string) => Boolean(state.bookmarks[sanitizeSlug(shiurSlug)]),
    [state.bookmarks]
  );

  const toggleBookmark = useCallback(
    async (item: { slug: string; title: string; category: string }) => {
      const safeSlug = sanitizeSlug(item.slug);
      const currentlySaved = Boolean(stateRef.current.bookmarks[safeSlug]);

      if (currentlySaved) {
        updateState((prev) => {
          const next = { ...prev.bookmarks };
          delete next[safeSlug];
          return { ...prev, bookmarks: next };
        });

        if (user?.emailVerified) {
          try {
            await nube.deleteDoc(nube.doc(nube.db, `users/${user.uid}/bookmarks`, safeSlug));
          } catch {
            avisarError();
          }
        }
      } else {
        const entry: LocalBookmark = {
          shiurSlug: safeSlug,
          title: clampString(item.title, BLUEPRINT_LIMITS.maxTitleLength),
          category: clampString(item.category, BLUEPRINT_LIMITS.maxCategoryLength),
          createdAtMs: Date.now(),
        };
        updateState((prev) => ({
          ...prev,
          bookmarks: { ...prev.bookmarks, [safeSlug]: entry },
        }));

        if (user?.emailVerified) {
          try {
            await ensureUserProfile(user);
            await nube.setDoc(nube.doc(nube.db, `users/${user.uid}/bookmarks`, safeSlug), {
              uid: user.uid,
              shiurSlug: safeSlug,
              title: entry.title,
              category: entry.category,
              createdAt: nube.serverTimestamp(),
            });
          } catch {
            avisarError();
          }
        }
      }
    },
    [ensureUserProfile, updateState, user]
  );

  const saveNote = useCallback(
    async (payload: { id?: string; shiurSlug: string; shiurTitle: string; content: string }) => {
      const cleanContent = sanitizeNoteContent(payload.content);
      if (!cleanContent) return false;

      const safeSlug = sanitizeSlug(payload.shiurSlug);
      const safeTitle = clampString(payload.shiurTitle, BLUEPRINT_LIMITS.maxTitleLength);
      const now = Date.now();
      const noteId = payload.id
        ? sanitizeSlug(payload.id, BLUEPRINT_LIMITS.maxIdLength)
        : `note_${now}_${Math.random().toString(36).slice(2, 8)}`;

      const existingLocal = stateRef.current.notes.find((n) => n.id === noteId);
      const nextNote: LocalStudyNote = {
        id: noteId,
        shiurSlug: safeSlug,
        shiurTitle: safeTitle,
        content: cleanContent,
        createdAtMs: existingLocal?.createdAtMs || now,
        updatedAtMs: now,
      };

      updateState((prev) => ({
        ...prev,
        notes: [nextNote, ...prev.notes.filter((n) => n.id !== noteId)],
      }));

      if (user?.emailVerified) {
        try {
          await ensureUserProfile(user);
          const ref = nube.doc(nube.db, `users/${user.uid}/notes`, noteId);
          if (existingLocal) {
            await nube.updateDoc(ref, {
              content: cleanContent,
              shiurTitle: safeTitle,
              updatedAt: nube.serverTimestamp(),
            });
          } else {
            await nube.setDoc(ref, {
              uid: user.uid,
              shiurSlug: safeSlug,
              shiurTitle: safeTitle,
              content: cleanContent,
              createdAt: nube.serverTimestamp(),
              updatedAt: nube.serverTimestamp(),
            });
          }
        } catch {
          avisarError();
          return false;
        }
      }
      return true;
    },
    [ensureUserProfile, updateState, user]
  );

  const deleteNote = useCallback(
    async (noteId: string) => {
      const safeId = sanitizeSlug(noteId, BLUEPRINT_LIMITS.maxIdLength);
      updateState((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== safeId),
      }));

      if (user?.emailVerified) {
        try {
          await nube.deleteDoc(nube.doc(nube.db, `users/${user.uid}/notes`, safeId));
        } catch {
          avisarError();
        }
      }
    },
    [updateState, user]
  );

  const saveCheckpoint = useCallback(
    async (payload: {
      shiurSlug: string;
      completedPrompts: string[];
      reflection: string;
      completed: boolean;
    }) => {
      const safeSlug = sanitizeSlug(payload.shiurSlug);
      const cleanPrompts = sanitizeStringList(
        payload.completedPrompts,
        BLUEPRINT_LIMITS.maxCompletedPrompts
      );
      const cleanReflection = sanitizeReflection(payload.reflection);

      const entry: LocalShiurCheckpoint = {
        shiurSlug: safeSlug,
        completedPrompts: cleanPrompts,
        reflection: cleanReflection,
        completed: Boolean(payload.completed),
        updatedAtMs: Date.now(),
      };

      updateState((prev) => ({
        ...prev,
        checkpoints: { ...prev.checkpoints, [safeSlug]: entry },
      }));

      if (user?.emailVerified) {
        try {
          await ensureUserProfile(user);
          const ref = nube.doc(nube.db, `users/${user.uid}/checkpoints`, safeSlug);
          const snap = await nube.getDoc(ref);
          if (snap.exists()) {
            await nube.updateDoc(ref, {
              completedPrompts: cleanPrompts,
              reflection: cleanReflection,
              completed: entry.completed,
              updatedAt: nube.serverTimestamp(),
            });
          } else {
            await nube.setDoc(ref, {
              uid: user.uid,
              shiurSlug: safeSlug,
              completedPrompts: cleanPrompts,
              reflection: cleanReflection,
              completed: entry.completed,
              updatedAt: nube.serverTimestamp(),
            });
          }
        } catch {
          avisarError();
        }
      }
    },
    [ensureUserProfile, updateState, user]
  );

  const lastRecordedRef = useRef<string>('');

  const recordVisit = useCallback(
    async (payload: {
      shiurSlug: string;
      title: string;
      category: string;
      mode: 'shiur' | 'lector' | 'split';
    }) => {
      const safeSlug = sanitizeSlug(payload.shiurSlug);
      const dedupeKey = `${safeSlug}:${payload.mode}`;
      if (lastRecordedRef.current === dedupeKey) return;
      lastRecordedRef.current = dedupeKey;

      const entry: LocalHistoryEntry = {
        shiurSlug: safeSlug,
        title: clampString(payload.title, BLUEPRINT_LIMITS.maxTitleLength),
        category: clampString(payload.category, BLUEPRINT_LIMITS.maxCategoryLength),
        mode: payload.mode,
        visitedAtMs: Date.now(),
      };

      updateState((prev) => ({
        ...prev,
        history: [entry, ...prev.history.filter((h) => h.shiurSlug !== safeSlug)].slice(0, 20),
      }));

      if (user?.emailVerified) {
        try {
          await ensureUserProfile(user);
          const ref = nube.doc(nube.db, `users/${user.uid}/history`, safeSlug);
          const snap = await nube.getDoc(ref);
          if (snap.exists()) {
            await nube.updateDoc(ref, {
              title: entry.title,
              category: entry.category,
              mode: entry.mode,
              visitedAt: nube.serverTimestamp(),
            });
          } else {
            await nube.setDoc(ref, {
              uid: user.uid,
              shiurSlug: safeSlug,
              title: entry.title,
              category: entry.category,
              mode: entry.mode,
              visitedAt: nube.serverTimestamp(),
            });
          }

          await nube.updateDoc(nube.doc(nube.db, 'users', user.uid), {
            lastStudiedSlug: safeSlug,
            lastStudiedTitle: entry.title,
            lastStudiedType: payload.mode === 'shiur' ? 'shiur' : 'lector',
            updatedAt: nube.serverTimestamp(),
          });
        } catch {
          avisarError();
        }
      }
    },
    [ensureUserProfile, updateState, user]
  );

  const value = useMemo<StudyContextValue>(
    () => ({
      user,
      authReady,
      isSyncing,
      authError,
      signInWithGoogle,
      signOutUser,
      pathProgress: state.pathProgress,
      bookmarks: state.bookmarks,
      notes: state.notes,
      checkpoints: state.checkpoints,
      history: state.history,
      rhythm,
      setWeeklyGoalDays,
      logStudyToday,
      togglePathModule,
      resetPathProgress,
      isBookmarked,
      toggleBookmark,
      saveNote,
      deleteNote,
      saveCheckpoint,
      recordVisit,
    }),
    [
      user,
      authReady,
      isSyncing,
      authError,
      signInWithGoogle,
      signOutUser,
      state,
      rhythm,
      setWeeklyGoalDays,
      logStudyToday,
      togglePathModule,
      resetPathProgress,
      isBookmarked,
      toggleBookmark,
      saveNote,
      deleteNote,
      saveCheckpoint,
      recordVisit,
    ]
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return ctx;
}
