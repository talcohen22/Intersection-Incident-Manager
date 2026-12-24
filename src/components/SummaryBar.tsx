import { Box, Paper, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { SEVERITIES, SEVERITY_LABEL } from '../types';
import { SEVERITY_COLOR } from '../theme';
import { duration, type Summary } from '../utils';

interface CardProps {
  label: string;
  value: ReactNode;
  caption?: ReactNode;
  accent?: string;
}

function Card({ label, value, caption, accent }: CardProps) {
  return (
    <Paper
      variant="outlined"
      sx={{ p: 2, borderTop: 4, borderTopColor: accent ?? 'primary.main' }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
        {label.toUpperCase()}
      </Typography>
      <Typography variant="h4" sx={{ color: accent, my: 0.5 }}>
        {value}
      </Typography>
      <Box sx={{ minHeight: 20 }}>
        <Typography variant="body2" color="text.secondary" component="div">
          {caption}
        </Typography>
      </Box>
    </Paper>
  );
}

export default function SummaryBar({ summary, now }: { summary: Summary; now: number }) {
  const oldest = summary.oldestUnhandled;
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
      }}
    >
      <Card
        label="Active incidents"
        value={summary.active}
        caption={`${summary.open} open · ${summary.inProgress} in progress`}
      />
      <Card
        label="Critical active"
        value={summary.criticalActive}
        accent={summary.criticalActive > 0 ? SEVERITY_COLOR.critical.main : undefined}
        caption={summary.criticalActive > 0 ? 'Needs immediate attention' : 'None right now'}
      />
      <Card
        label="Active by severity"
        value={
          <Stack direction="row" spacing={1.5} sx={{ fontSize: 'inherit' }}>
            {SEVERITIES.map((s) => (
              <Box
                key={s}
                title={SEVERITY_LABEL[s]}
                aria-label={`${SEVERITY_LABEL[s]}: ${summary.activeBySeverity[s]}`}
                sx={{ color: SEVERITY_COLOR[s].main }}
              >
                {summary.activeBySeverity[s]}
              </Box>
            ))}
          </Stack>
        }
        caption="Critical · High · Medium · Low"
      />
      <Card
        label="Oldest unhandled"
        value={oldest ? duration(oldest.reportedAt, now) : '—'}
        caption={oldest ? oldest.intersection : 'No open incidents'}
        accent={oldest ? SEVERITY_COLOR[oldest.severity].main : undefined}
      />
    </Box>
  );
}
