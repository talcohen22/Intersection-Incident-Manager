import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { TYPE_LABEL, type Incident, type Severity } from '../types';
import { SEVERITY_COLOR } from '../theme';
import { formatDateTime, timeAgo } from '../utils';
import SeveritySelect from './SeveritySelect';
import StatusButton, { StatusChip } from './StatusButton';

interface Props {
  incidents: Incident[];
  now: number;
  hasAny: boolean;
  filtersActive: boolean;
  onAdvance: (id: string) => void;
  onSeverityChange: (id: string, s: Severity) => void;
  onClearFilters: () => void;
  onReport: () => void;
}

function EmptyState({
  hasAny,
  filtersActive,
  onClearFilters,
  onReport,
}: Pick<Props, 'hasAny' | 'filtersActive' | 'onClearFilters' | 'onReport'>) {
  const noMatches = hasAny && filtersActive;
  return (
    <Box sx={{ py: 8, px: 2, textAlign: 'center' }}>
      <SearchOffIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
      <Typography variant="h6" sx={{ mt: 1 }}>
        {noMatches ? 'No incidents match these filters' : 'No incidents reported'}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {noMatches
          ? 'Try a different status or severity.'
          : 'New incidents will show up here as soon as they are reported.'}
      </Typography>
      {noMatches ? (
        <Button variant="outlined" onClick={onClearFilters}>
          Clear filters
        </Button>
      ) : (
        <Button variant="contained" onClick={onReport}>
          Report incident
        </Button>
      )}
    </Box>
  );
}

export default function IncidentTable(props: Props) {
  const { incidents, now, onAdvance, onSeverityChange } = props;
  return (
    <Paper variant="outlined">
      {incidents.length === 0 ? (
        <EmptyState {...props} />
      ) : (
        <TableContainer>
          <Table sx={{ minWidth: 860 }}>
            <TableHead>
              <TableRow>
                <TableCell>Intersection</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Severity</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Reported</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {incidents.map((i) => {
                const done = i.status === 'resolved';
                return (
                  <TableRow key={i.id} hover sx={{ opacity: done ? 0.6 : 1 }}>
                    <TableCell
                      sx={{
                        borderLeft: 6,
                        borderLeftColor: done ? 'divider' : SEVERITY_COLOR[i.severity].main,
                        maxWidth: 340,
                      }}
                    >
                      <Typography sx={{ fontWeight: 600 }}>{i.intersection}</Typography>
                      {i.description && (
                        <Typography variant="body2" color="text.secondary">
                          {i.description}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>{TYPE_LABEL[i.type]}</TableCell>
                    <TableCell>
                      <SeveritySelect
                        value={i.severity}
                        disabled={done}
                        label={`Severity for ${i.intersection}`}
                        onChange={(s) => onSeverityChange(i.id, s)}
                      />
                    </TableCell>
                    <TableCell>
                      <StatusChip status={i.status} />
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title={formatDateTime(i.reportedAt)}>
                        <span>{timeAgo(i.reportedAt, now)}</span>
                      </Tooltip>
                    </TableCell>
                    <TableCell align="right">
                      <StatusButton status={i.status} onAdvance={() => onAdvance(i.id)} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}
