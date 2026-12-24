import type { Incident, Severity, Status } from './types';
import { SEVERITIES } from './types';

export interface Filters {
  status: Status | 'all';
  severity: Severity | 'all';
}

export const DEFAULT_FILTERS: Filters = { status: 'all', severity: 'all' };

const SEVERITY_RANK: Record<Severity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
};

const STATUS_RANK: Record<Status, number> = { open: 0, in_progress: 1, resolved: 2 };

const time = (iso: string) => new Date(iso).getTime();

/** Active first; severity, then Open before In Progress, then oldest first. Resolved: newest update first. */
export function compareIncidents(a: Incident, b: Incident): number {
  const aDone = a.status === 'resolved';
  const bDone = b.status === 'resolved';
  if (aDone !== bDone) return aDone ? 1 : -1;
  if (aDone && bDone) return time(b.updatedAt) - time(a.updatedAt);
  return (
    SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity] ||
    STATUS_RANK[a.status] - STATUS_RANK[b.status] ||
    time(a.reportedAt) - time(b.reportedAt)
  );
}

export const sortIncidents = (list: Incident[]): Incident[] =>
  [...list].sort(compareIncidents);

export function filterIncidents(list: Incident[], f: Filters): Incident[] {
  return list.filter(
    (i) =>
      (f.status === 'all' || i.status === f.status) &&
      (f.severity === 'all' || i.severity === f.severity),
  );
}

export interface Summary {
  total: number;
  active: number;
  open: number;
  inProgress: number;
  resolved: number;
  criticalActive: number;
  oldestUnhandled: Incident | null;
  activeBySeverity: Record<Severity, number>;
}

export function computeSummary(list: Incident[]): Summary {
  const activeBySeverity = Object.fromEntries(
    SEVERITIES.map((s) => [s, 0]),
  ) as Record<Severity, number>;
  let open = 0;
  let inProgress = 0;
  let resolved = 0;
  let oldest: Incident | null = null;

  for (const i of list) {
    if (i.status === 'resolved') {
      resolved++;
      continue;
    }
    if (i.status === 'open') {
      open++;
      if (!oldest || time(i.reportedAt) < time(oldest.reportedAt)) oldest = i;
    } else inProgress++;
    activeBySeverity[i.severity]++;
  }

  return {
    total: list.length,
    active: open + inProgress,
    open,
    inProgress,
    resolved,
    criticalActive: activeBySeverity.critical,
    oldestUnhandled: oldest,
    activeBySeverity,
  };
}

export function timeAgo(iso: string, now: number = Date.now()): string {
  const mins = Math.max(0, Math.floor((now - time(iso)) / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ${mins % 60}m ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function duration(iso: string, now: number = Date.now()): string {
  const t = timeAgo(iso, now);
  return t === 'just now' ? t : t.replace(' ago', '');
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export interface FormValues {
  intersection: string;
  type: Incident['type'] | '';
  severity: Severity | '';
  description: string;
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const MAX_INTERSECTION = 80;
export const MAX_DESCRIPTION = 300;

export function validateForm(v: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = v.intersection.trim();
  if (!name) errors.intersection = 'Intersection is required';
  else if (name.length < 3) errors.intersection = 'Enter at least 3 characters';
  else if (name.length > MAX_INTERSECTION)
    errors.intersection = `Max ${MAX_INTERSECTION} characters`;
  if (!v.type) errors.type = 'Select an incident type';
  if (!v.severity) errors.severity = 'Select a severity';
  if (v.description.trim().length > MAX_DESCRIPTION)
    errors.description = `Max ${MAX_DESCRIPTION} characters`;
  return errors;
}
