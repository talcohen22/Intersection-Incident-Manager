import { MenuItem, Select } from '@mui/material';
import { SEVERITIES, SEVERITY_LABEL, type Severity } from '../types';
import { SEVERITY_COLOR } from '../theme';

interface Props {
  value: Severity;
  disabled?: boolean;
  label: string;
  onChange: (s: Severity) => void;
}

export default function SeveritySelect({ value, disabled, label, onChange }: Props) {
  const color = SEVERITY_COLOR[value];
  return (
    <Select
      size="small"
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value as Severity)}
      inputProps={{ 'aria-label': label }}
      sx={{
        minWidth: 112,
        fontWeight: 600,
        color: color.main,
        bgcolor: color.bg,
        '& .MuiOutlinedInput-notchedOutline': { borderColor: color.main },
        '&.Mui-disabled': { WebkitTextFillColor: color.main, opacity: 0.55 },
        '& .Mui-disabled': { WebkitTextFillColor: color.main },
      }}
    >
      {SEVERITIES.map((s) => (
        <MenuItem key={s} value={s} sx={{ color: SEVERITY_COLOR[s].main, fontWeight: 600 }}>
          {SEVERITY_LABEL[s]}
        </MenuItem>
      ))}
    </Select>
  );
}
