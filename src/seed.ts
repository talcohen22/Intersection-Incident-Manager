import type { Incident } from './types';

const ago = (mins: number) => new Date(Date.now() - mins * 60000).toISOString();

type Row = Omit<Incident, 'id' | 'reportedAt' | 'updatedAt'> & {
  reportedMinsAgo: number;
  updatedMinsAgo?: number;
};

const rows: Row[] = [
  {
    intersection: 'Main St & 5th Ave',
    type: 'accident',
    severity: 'critical',
    status: 'open',
    reportedMinsAgo: 18,
  },
  {
    intersection: 'Highway 1 Ramp & Oak Blvd',
    type: 'accident',
    severity: 'critical',
    status: 'in_progress',
    reportedMinsAgo: 47,
    updatedMinsAgo: 20,
  },
  {
    intersection: 'Elm St & Broadway',
    type: 'signal_failure',
    severity: 'high',
    status: 'open',
    reportedMinsAgo: 32,
  },
  {
    intersection: 'Park Ave & 12th St',
    type: 'signal_failure',
    severity: 'high',
    status: 'in_progress',
    reportedMinsAgo: 95,
    updatedMinsAgo: 60,
  },
  {
    intersection: 'River Rd & Mill St',
    type: 'road_hazard',
    severity: 'medium',
    status: 'open',
    reportedMinsAgo: 140,
  },
  {
    intersection: 'University Dr & Campus Way',
    type: 'congestion',
    severity: 'medium',
    status: 'open',
    reportedMinsAgo: 25,
  },
  {
    intersection: 'Lakeview Ave & 3rd St',
    type: 'road_hazard',
    severity: 'low',
    status: 'open',
    reportedMinsAgo: 210,
  },
  {
    intersection: 'Station Sq & Market St',
    type: 'other',
    severity: 'low',
    status: 'in_progress',
    reportedMinsAgo: 300,
    updatedMinsAgo: 120,
  },
  {
    intersection: 'Cedar Ln & Maple Ave',
    type: 'accident',
    severity: 'medium',
    status: 'resolved',
    reportedMinsAgo: 400,
    updatedMinsAgo: 330,
  },
  {
    intersection: 'Harbor Blvd & 9th St',
    type: 'signal_failure',
    severity: 'high',
    status: 'resolved',
    reportedMinsAgo: 520,
    updatedMinsAgo: 450,
  },
];

export function buildSeed(): Incident[] {
  return rows.map(({ reportedMinsAgo, updatedMinsAgo, ...r }) => ({
    ...r,
    id: crypto.randomUUID(),
    reportedAt: ago(reportedMinsAgo),
    updatedAt: ago(updatedMinsAgo ?? reportedMinsAgo),
  }));
}
