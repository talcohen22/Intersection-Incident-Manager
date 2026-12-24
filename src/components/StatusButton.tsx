import { Button, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { NEXT_STATUS, STATUS_LABEL, type Status } from '../types';

const CHIP_COLOR: Record<Status, 'default' | 'warning' | 'success'> = {
  open: 'default',
  in_progress: 'warning',
  resolved: 'success',
};

export function StatusChip({ status }: { status: Status }) {
  return (
    <Chip
      size="small"
      label={STATUS_LABEL[status]}
      color={CHIP_COLOR[status]}
      variant={status === 'open' ? 'outlined' : 'filled'}
    />
  );
}

export default function StatusButton({
  status,
  onAdvance,
}: {
  status: Status;
  onAdvance: () => void;
}) {
  const next = NEXT_STATUS[status];
  if (!next) {
    return (
      <Button size="small" disabled startIcon={<CheckCircleIcon />} sx={{ whiteSpace: 'nowrap' }}>
        Resolved
      </Button>
    );
  }
  return (
    <Button
      size="small"
      variant="outlined"
      endIcon={<ArrowForwardIcon />}
      onClick={onAdvance}
      sx={{ whiteSpace: 'nowrap' }}
    >
      {next === 'resolved' ? 'Resolve' : 'Start'}
    </Button>
  );
}
