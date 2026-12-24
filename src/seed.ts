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
    description: 'Multi-vehicle collision, two lanes blocked, emergency services requested.',
    reportedMinsAgo: 18,
  },
  {
    intersection: 'Highway 1 Ramp & Oak Blvd',
    type: 'accident',
    severity: 'critical',
    status: 'in_progress',
    description: 'Truck overturned on the ramp. Police on scene, tow en route.',
    reportedMinsAgo: 47,
    updatedMinsAgo: 20,
  },
  {
    intersection: 'Elm St & Broadway',
    type: 'signal_failure',
    severity: 'high',
    status: 'open',
    description: 'All signal heads dark after power outage; traffic is self-regulating.',
    reportedMinsAgo: 32,
  },
  {
    intersection: 'Park Ave & 12th St',
    type: 'signal_failure',
    severity: 'high',
    status: 'in_progress',
    description: 'Left-turn arrow stuck on red. Maintenance crew dispatched.',
    reportedMinsAgo: 95,
    updatedMinsAgo: 60,
  },
  {
    intersection: 'River Rd & Mill St',
    type: 'road_hazard',
    severity: 'medium',
    status: 'open',
    description: 'Large pothole in the right lane near the crosswalk.',
    reportedMinsAgo: 140,
  },
  {
    intersection: 'University Dr & Campus Way',
    type: 'congestion',
    severity: 'medium',
    status: 'open',
    description: 'Heavy queues after event; signal timing may need adjusting.',
    reportedMinsAgo: 25,
  },
  {
    intersection: 'Lakeview Ave & 3rd St',
    type: 'road_hazard',
    severity: 'low',
    status: 'open',
    description: 'Debris on shoulder, no lane impact.',
    reportedMinsAgo: 210,
  },
  {
    intersection: 'Station Sq & Market St',
    type: 'other',
    severity: 'low',
    status: 'in_progress',
    description: 'Faded crosswalk markings reported by a pedestrian.',
    reportedMinsAgo: 300,
    updatedMinsAgo: 120,
  },
  {
    intersection: 'Cedar Ln & Maple Ave',
    type: 'accident',
    severity: 'medium',
    status: 'resolved',
    description: 'Minor fender bender, vehicles moved to the shoulder.',
    reportedMinsAgo: 400,
    updatedMinsAgo: 330,
  },
  {
    intersection: 'Harbor Blvd & 9th St',
    type: 'signal_failure',
    severity: 'high',
    status: 'resolved',
    description: 'Signal controller reset on site, normal operation restored.',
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
