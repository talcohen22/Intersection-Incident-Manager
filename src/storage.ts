import type { Incident } from './types';
import { SEVERITIES, STATUSES, TYPES } from './types';
import { buildSeed } from './seed';

const KEY = 'incidents:v1';

export type LoadResult = { incidents: Incident[]; corrupt: boolean };

function isIncident(x: unknown): x is Incident {
  if (!x || typeof x !== 'object') return false;
  const i = x as Record<string, unknown>;
  return (
    typeof i.id === 'string' &&
    typeof i.intersection === 'string' &&
    TYPES.includes(i.type as Incident['type']) &&
    SEVERITIES.includes(i.severity as Incident['severity']) &&
    STATUSES.includes(i.status as Incident['status']) &&
    typeof i.reportedAt === 'string' &&
    !Number.isNaN(Date.parse(i.reportedAt)) &&
    typeof i.updatedAt === 'string' &&
    !Number.isNaN(Date.parse(i.updatedAt))
  );
}

/** Missing key: seed data. Present but unreadable: empty list, flagged as corrupt. */
export function loadIncidents(): LoadResult {
  let raw: string | null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return { incidents: buildSeed(), corrupt: false };
  }
  if (raw === null) return { incidents: buildSeed(), corrupt: false };
  try {
    const data: unknown = JSON.parse(raw);
    if (Array.isArray(data) && data.every(isIncident)) {
      return { incidents: data, corrupt: false };
    }
  } catch {
    /* fall through */
  }
  return { incidents: [], corrupt: true };
}

/** Returns false if the write failed (quota, private mode). */
export function saveIncidents(list: Incident[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}
