import { useState } from 'react';
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import {
  SEVERITIES,
  SEVERITY_LABEL,
  TYPES,
  TYPE_LABEL,
  type Severity,
} from '../types';
import {
  MAX_DESCRIPTION,
  MAX_INTERSECTION,
  validateForm,
  type FormErrors,
  type FormValues,
} from '../utils';

interface Props {
  open: boolean;
  intersections: string[];
  onClose: () => void;
  onSubmit: (v: FormValues) => void;
}

const EMPTY: FormValues = {
  intersection: '',
  type: '',
  severity: 'medium',
  description: '',
};

export default function IncidentForm({ open, intersections, onClose, onSubmit }: Props) {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (patch: Partial<FormValues>) => {
    const next = { ...values, ...patch };
    setValues(next);
    if (submitted) setErrors(validateForm(next));
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateForm(values);
    setSubmitted(true);
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit(values);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{ transition: { onExited: reset } }}
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>Report a new incident</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <Autocomplete
              freeSolo
              options={intersections}
              inputValue={values.intersection}
              onInputChange={(_, v) => update({ intersection: v })}
              renderInput={(params) => (
                <TextField
                  {...params}
                  autoFocus
                  required
                  label="Intersection"
                  placeholder="e.g. Main St & 5th Ave"
                  error={!!errors.intersection}
                  helperText={errors.intersection ?? `${values.intersection.length}/${MAX_INTERSECTION}`}
                />
              )}
            />
            <TextField
              select
              required
              label="Incident type"
              value={values.type}
              onChange={(e) => update({ type: e.target.value as FormValues['type'] })}
              error={!!errors.type}
              helperText={errors.type}
            >
              {TYPES.map((t) => (
                <MenuItem key={t} value={t}>
                  {TYPE_LABEL[t]}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              required
              label="Severity"
              value={values.severity}
              onChange={(e) => update({ severity: e.target.value as Severity })}
              error={!!errors.severity}
              helperText={errors.severity}
            >
              {SEVERITIES.map((s) => (
                <MenuItem key={s} value={s}>
                  {SEVERITY_LABEL[s]}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Description (optional)"
              multiline
              minRows={3}
              value={values.description}
              onChange={(e) => update({ description: e.target.value })}
              error={!!errors.description}
              helperText={errors.description ?? `${values.description.length}/${MAX_DESCRIPTION}`}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Report incident
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
