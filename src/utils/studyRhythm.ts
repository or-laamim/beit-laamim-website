import type { ParashaStudyItem } from '../data.ts';

export interface StudyRhythmPrefs {
  weeklyGoalDays: number; // Gentle goal: 2, 3, 5, or 7 days/week
  studyDates: string[]; // Unique YYYY-MM-DD local dates
}

export interface WeekDaySlot {
  isoDate: string;
  shortLabel: string; // D, L, M, M, J, V, Sh
  fullLabel: string;
  studied: boolean;
  isToday: boolean;
  isShabat: boolean;
}

export interface StudyRhythmSummary {
  weekDays: WeekDaySlot[];
  studiedThisWeek: number;
  weeklyGoalDays: number;
  goalMetThisWeek: boolean;
  progressPercent: number;
  weeklyStreak: number;
  studiedToday: boolean;
  totalStudyDays: number;
}

export const DEFAULT_RHYTHM_PREFS: StudyRhythmPrefs = {
  weeklyGoalDays: 3,
  studyDates: [],
};

export const WEEKLY_GOAL_OPTIONS = [
  { days: 2, label: '2 días · Paso sereno' },
  { days: 3, label: '3 días · Constancia habitual' },
  { days: 5, label: '5 días · Ritmo diario laboral' },
  { days: 7, label: '7 días · Estudio cotidiano' },
] as const;

const DAY_LABELS = [
  { short: 'D', full: 'Domingo' },
  { short: 'L', full: 'Lunes' },
  { short: 'M', full: 'Martes' },
  { short: 'Mi', full: 'Miércoles' },
  { short: 'J', full: 'Jueves' },
  { short: 'V', full: 'Viernes' },
  { short: 'Sh', full: 'Shabat' },
] as const;

export function toLocalIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function clampWeeklyGoal(days: number): number {
  if (!Number.isFinite(days)) return 3;
  return Math.max(1, Math.min(7, Math.round(days)));
}

export function normalizeStudyDates(dates: string[]): string[] {
  const valid = dates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  return Array.from(new Set(valid)).sort().slice(-365);
}

function getStartOfHebrewWeek(date: Date): Date {
  // Sunday (0) through Shabat (6)
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() - copy.getDay());
  return copy;
}

function addDays(date: Date, delta: number): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + delta);
  return copy;
}

/**
 * Computes a serene Sun–Shabat weekly study rhythm summary and consecutive weekly streak.
 */
export function computeStudyRhythm(
  prefs: StudyRhythmPrefs,
  now: Date = new Date()
): StudyRhythmSummary {
  const goal = clampWeeklyGoal(prefs.weeklyGoalDays);
  const dateSet = new Set(normalizeStudyDates(prefs.studyDates));
  const todayIso = toLocalIsoDate(now);
  const weekStart = getStartOfHebrewWeek(now);

  const weekDays: WeekDaySlot[] = DAY_LABELS.map((label, idx) => {
    const slotDate = addDays(weekStart, idx);
    const isoDate = toLocalIsoDate(slotDate);
    return {
      isoDate,
      shortLabel: label.short,
      fullLabel: label.full,
      studied: dateSet.has(isoDate),
      isToday: isoDate === todayIso,
      isShabat: idx === 6,
    };
  });

  const studiedThisWeek = weekDays.filter((d) => d.studied).length;
  const goalMetThisWeek = studiedThisWeek >= goal;
  const progressPercent = Math.min(100, Math.round((studiedThisWeek / goal) * 100));

  // Count consecutive weeks meeting the gentle weekly goal (including current week if met,
  // or continuing seamlessly from previous week if current week is still in progress)
  const countDaysInWeek = (start: Date): number => {
    let count = 0;
    for (let i = 0; i < 7; i += 1) {
      if (dateSet.has(toLocalIsoDate(addDays(start, i)))) count += 1;
    }
    return count;
  };

  let weeklyStreak = goalMetThisWeek ? 1 : 0;
  let probeStart = addDays(weekStart, -7);
  for (let w = 0; w < 52; w += 1) {
    if (countDaysInWeek(probeStart) >= goal) {
      weeklyStreak += 1;
      probeStart = addDays(probeStart, -7);
    } else {
      break;
    }
  }

  return {
    weekDays,
    studiedThisWeek,
    weeklyGoalDays: goal,
    goalMetThisWeek,
    progressPercent,
    weeklyStreak,
    studiedToday: dateSet.has(todayIso),
    totalStudyDays: dateSet.size,
  };
}

