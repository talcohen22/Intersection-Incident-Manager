export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type Status = 'open' | 'in_progress' | 'resolved';
export type IncidentType =
  | 'accident'
  | 'signal_failure'
  | 'road_hazard'
  | 'congestion'
  | 'other';

export interface Incident {
  id: string;
  intersection: string;
  type: IncidentType;
  severity: Severity;
  status: Status;
  description?: string;
  reportedAt: string;
  updatedAt: string;
}

export const SEVERITIES: Severity[] = ['critical', 'high', 'medium', 'low'];
export const STATUSES: Status[] = ['open', 'in_progress', 'resolved'];
export const TYPES: IncidentType[] = [
  'accident',
  'signal_failure',
  'road_hazard',
  'congestion',
  'other',
];

export const SEVERITY_LABEL: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const STATUS_LABEL: Record<Status, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

export const TYPE_LABEL: Record<IncidentType, string> = {
  accident: 'Accident',
  signal_failure: 'Signal failure',
  road_hazard: 'Road hazard',
  congestion: 'Congestion',
  other: 'Other',
};

export const NEXT_STATUS: Record<Status, Status | null> = {
  open: 'in_progress',
  in_progress: 'resolved',
  resolved: null,
};
