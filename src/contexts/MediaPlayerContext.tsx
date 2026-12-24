import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ShiurData } from '../data';
import { extractYouTubeId } from '../utils/catalog';

export type MiniPlayerSource = 'podcast' | 'video';

interface MediaPlayerContextValue {
  activeShiur: ShiurData | null;
  sourceMode: MiniPlayerSource;
  isExpanded: boolean;
  openMiniPlayer: (shiur: ShiurData, preferred?: MiniPlayerSource) => void;
  closeMiniPlayer: () => void;
  toggleExpanded: () => void;
  setSourceMode: (mode: MiniPlayerSource) => void;
}

const MediaPlayerContext = createContext<MediaPlayerContextValue | null>(null);

export function MediaPlayerProvider({ children }: { children: ReactNode }) {
  const [activeShiur, setActiveShiur] = useState<ShiurData | null>(null);
  const [sourceMode, setSourceMode] = useState<MiniPlayerSource>('podcast');
  const [isExpanded, setIsExpanded] = useState(true);

  const openMiniPlayer = useCallback((shiur: ShiurData, preferred: MiniPlayerSource = 'podcast') => {
    const hasPodcast = Boolean(extractYouTubeId(shiur.podcast_youtube_url));
    const hasVideo = Boolean(extractYouTubeId(shiur.youtube_url));
    if (!hasPodcast && !hasVideo) return;

    const chosen: MiniPlayerSource =
      preferred === 'podcast'
        ? hasPodcast
          ? 'podcast'
          : 'video'
        : hasVideo
          ? 'video'
          : 'podcast';

    setActiveShiur(shiur);
    setSourceMode(chosen);
    setIsExpanded(true);
  }, []);

  const closeMiniPlayer = useCallback(() => {
    setActiveShiur(null);
  }, []);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const value = useMemo<MediaPlayerContextValue>(
    () => ({
      activeShiur,
      sourceMode,
      isExpanded,
      openMiniPlayer,
      closeMiniPlayer,
      toggleExpanded,
      setSourceMode,
    }),
    [activeShiur, sourceMode, isExpanded, openMiniPlayer, closeMiniPlayer, toggleExpanded]
  );

  return <MediaPlayerContext.Provider value={value}>{children}</MediaPlayerContext.Provider>;
}

export function useMediaPlayer(): MediaPlayerContextValue {
  const ctx = useContext(MediaPlayerContext);
  if (!ctx) {
    throw new Error('useMediaPlayer must be used within MediaPlayerProvider');
  }
  return ctx;
}
