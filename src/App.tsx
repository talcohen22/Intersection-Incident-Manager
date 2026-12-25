import { useEffect, useMemo, useState } from 'react';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import TrafficIcon from '@mui/icons-material/Traffic';
import { useIncidents } from './useIncidents';
import {
  DEFAULT_FILTERS,
  computeSummary,
  filterIncidents,
  sortIncidents,
  type Filters,
} from './utils';
import SummaryBar from './components/SummaryBar';
import FilterBar from './components/FilterBar';
import IncidentTable from './components/IncidentTable';
import IncidentForm from './components/IncidentForm';

export default function App() {
  const { incidents, addIncident, advanceStatus, changeSeverity } = useIncidents();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  // Keep relative times fresh.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);

  const summary = useMemo(() => computeSummary(incidents), [incidents]);
  const visible = useMemo(
    () => sortIncidents(filterIncidents(incidents, filters)),
    [incidents, filters],
  );
  const intersections = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.intersection))).sort(),
    [incidents],
  );
  const filtersActive = filters.status !== 'all' || filters.severity !== 'all';

  return (
    <>
      <AppBar position="static" color="primary" elevation={0}>
        <Toolbar sx={{ gap: 1.5 }}>
          <TrafficIcon />
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }} noWrap>
            Intersection Incident Manager
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            onClick={() => setFormOpen(true)}
            sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            Report<Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>&nbsp;incident</Box>
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <SummaryBar summary={summary} now={now} />
          <FilterBar
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters(DEFAULT_FILTERS)}
            shown={visible.length}
            total={incidents.length}
          />
          <IncidentTable
            incidents={visible}
            now={now}
            hasAny={incidents.length > 0}
            filtersActive={filtersActive}
            onAdvance={advanceStatus}
            onSeverityChange={changeSeverity}
            onClearFilters={() => setFilters(DEFAULT_FILTERS)}
            onReport={() => setFormOpen(true)}
          />
        </Box>
      </Container>

      <IncidentForm
        open={formOpen}
        intersections={intersections}
        onClose={() => setFormOpen(false)}
        onSubmit={(v) => {
          addIncident(v);
          // New incidents are Open; clear filters only if they would hide it.
          const hidden =
            (filters.status !== 'all' && filters.status !== 'open') ||
            (filters.severity !== 'all' && filters.severity !== v.severity);
          if (hidden) setFilters(DEFAULT_FILTERS);
          setFormOpen(false);
        }}
      />
    </>
  );
}
