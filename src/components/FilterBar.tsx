import { Button, MenuItem, Paper, TextField, Typography } from '@mui/material';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import {
  SEVERITIES,
  SEVERITY_LABEL,
  STATUSES,
  STATUS_LABEL,
  type Severity,
  type Status,
} from '../types';
import type { Filters } from '../utils';

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  onClear: () => void;
  shown: number;
  total: number;
}

export default function FilterBar({ filters, onChange, onClear, shown, total }: Props) {
  const active = filters.status !== 'all' || filters.severity !== 'all';
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <TextField
        select
        size="small"
        label="Status"
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value as Status | 'all' })}
        sx={{ minWidth: 160, flex: { xs: '1 1 140px', sm: '0 0 auto' } }}
      >
        <MenuItem value="all">All statuses</MenuItem>
        {STATUSES.map((s) => (
          <MenuItem key={s} value={s}>
            {STATUS_LABEL[s]}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        size="small"
        label="Severity"
        value={filters.severity}
        onChange={(e) =>
          onChange({ ...filters, severity: e.target.value as Severity | 'all' })
        }
        sx={{ minWidth: 160, flex: { xs: '1 1 140px', sm: '0 0 auto' } }}
      >
        <MenuItem value="all">All severities</MenuItem>
        {SEVERITIES.map((s) => (
          <MenuItem key={s} value={s}>
            {SEVERITY_LABEL[s]}
          </MenuItem>
        ))}
      </TextField>
      <Button
        startIcon={<FilterAltOffIcon />}
        onClick={onClear}
        disabled={!active}
        color="inherit"
      >
        Clear
      </Button>
      <Typography variant="body2" color="text.secondary" sx={{ ml: { sm: 'auto' } }}>
        Showing {shown} of {total} incidents
      </Typography>
    </Paper>
  );
}
