import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import type { Incident, Severity } from './types';
import { NEXT_STATUS, SEVERITY_LABEL, STATUS_LABEL } from './types';
import { loadIncidents, saveIncidents } from './storage';
import type { FormValues } from './utils';

export function useIncidents() {
  const [initial] = useState(loadIncidents);
  const [incidents, setIncidents] = useState<Incident[]>(initial.incidents);
  const latest = useRef(incidents);
  latest.current = incidents;

  useEffect(() => {
    if (initial.corrupt) {
      toast.error('Saved data was unreadable and was reset', { id: 'corrupt' });
    }
  }, [initial.corrupt]);

  // Persist on every change (this also stores the seed on first load).
  useEffect(() => {
    if (!saveIncidents(incidents)) {
      toast.error('Could not save changes', { id: 'save-error' });
    }
  }, [incidents]);

  const addIncident = useCallback((v: FormValues) => {
    const now = new Date().toISOString();
    const description = v.description.trim();
    const incident: Incident = {
      id: crypto.randomUUID(),
      intersection: v.intersection.trim(),
      type: v.type as Incident['type'],
      severity: v.severity as Severity,
      status: 'open',
      description: description || undefined,
      reportedAt: now,
      updatedAt: now,
    };
    setIncidents((prev) => [incident, ...prev]);
    toast.success(
      `Incident reported: ${incident.intersection} (${SEVERITY_LABEL[incident.severity]})`,
    );
  }, []);

  const advanceStatus = useCallback((id: string) => {
    const target = latest.current.find((i) => i.id === id);
    const next = target && NEXT_STATUS[target.status];
    if (!target || !next) return;
    setIncidents((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: next, updatedAt: new Date().toISOString() } : i,
      ),
    );
    toast.success(
      next === 'resolved'
        ? `${target.intersection} resolved`
        : `${target.intersection}: ${STATUS_LABEL[target.status]} → ${STATUS_LABEL[next]}`,
      { id: `${id}-status` },
    );
  }, []);

  const changeSeverity = useCallback((id: string, severity: Severity) => {
    const target = latest.current.find((i) => i.id === id);
    if (!target || target.status === 'resolved' || target.severity === severity) return;
    setIncidents((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, severity, updatedAt: new Date().toISOString() } : i,
      ),
    );
    toast.success(
      `${target.intersection}: severity ${SEVERITY_LABEL[target.severity]} → ${SEVERITY_LABEL[severity]}`,
      { id: `${id}-severity` },
    );
  }, []);

  return { incidents, addIncident, advanceStatus, changeSeverity };
}
