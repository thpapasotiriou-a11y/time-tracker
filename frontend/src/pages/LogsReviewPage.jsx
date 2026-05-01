import { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, ToggleButtonGroup, ToggleButton, IconButton,
  Table, TableHead, TableRow, TableCell, TableBody, TableFooter,
  Paper, Chip, Tooltip, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, TextField, Alert, CircularProgress,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import ChevronLeftIcon  from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import EditIcon   from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import dayjs from 'dayjs';
import client from '../api/client';

function minutesToHHMM(mins) {
  if (!mins && mins !== 0) return '—';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m`;
}

function fmtTime(t) {
  if (!t) return '—';
  return t.slice(0, 5);
}

// ── Month calendar ──────────────────────────────────────────────────────────

function MonthView({ year, month, monthData }) {
  const firstDay    = dayjs(`${year}-${String(month).padStart(2, '0')}-01`);
  const daysInMonth = firstDay.daysInMonth();
  const offset      = (firstDay.day() + 6) % 7; // Monday-first

  const byDate = {};
  monthData.forEach((r) => { byDate[r.log_date] = r.total_minutes; });

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const headers = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5, mb: 0.5 }}>
        {headers.map((h) => (
          <Typography key={h} variant="caption" align="center" fontWeight={700} color="text.secondary">
            {h}
          </Typography>
        ))}
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5 }}>
        {cells.map((d, i) => {
          if (!d) return <Box key={`empty-${i}`} sx={{ minHeight: 64 }} />;
          const key  = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const mins = byDate[key];
          return (
            <Paper
              key={key}
              variant="outlined"
              sx={{
                minHeight: 64,
                p: 0.75,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                bgcolor: mins ? 'rgba(129, 140, 248, 0.12)' : 'rgba(255,255,255,0.02)',
              }}
            >
              <Typography variant="caption" fontWeight={600}>{d}</Typography>
              {mins ? (
                <Typography variant="caption" color="primary.main">
                  {minutesToHHMM(mins)}
                </Typography>
              ) : (
                <Typography variant="caption" color="text.disabled">—</Typography>
              )}
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}

// ── Edit dialog ──────────────────────────────────────────────────────────────

function EditDialog({ log, open, onClose, onSaved }) {
  const [form, setForm]   = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (log) {
      setForm({
        category:     log.category,
        activityName: log.activity_name,
        description:  log.description || '',
        date:         dayjs(log.log_date),
        startTime:    dayjs(`1970-01-01T${log.start_time}`),
        endTime:      dayjs(`1970-01-01T${log.end_time}`),
      });
      setError('');
    }
  }, [log]);

  const set = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const handleSave = async () => {
    if (!form.endTime || !form.startTime) return;
    const diff = form.endTime.diff(form.startTime, 'minute');
    if (diff <= 0) { setError('End time must be after start time.'); return; }

    setSaving(true);
    try {
      await client.put(`/api/logs/${log.id}`, {
        category:         form.category,
        activity_name:    form.activityName,
        description:      form.description || null,
        log_date:         form.date.format('YYYY-MM-DD'),
        start_time:       form.startTime.format('HH:mm'),
        end_time:         form.endTime.format('HH:mm'),
        duration_minutes: diff,
      });
      onSaved();
    } catch {
      setError('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Log</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
        <TextField label="Category" value={form.category || ''} onChange={(e) => set('category', e.target.value)} inputProps={{ maxLength: 50 }} fullWidth />
        <TextField label="Activity Name" value={form.activityName || ''} onChange={(e) => set('activityName', e.target.value)} inputProps={{ maxLength: 100 }} fullWidth />
        <TextField label="Description" value={form.description || ''} onChange={(e) => set('description', e.target.value)} inputProps={{ maxLength: 500 }} multiline minRows={2} fullWidth />
        <DatePicker label="Date" value={form.date || null} onChange={(v) => set('date', v)} format="DD-MM-YYYY" slotProps={{ textField: { fullWidth: true } }} />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TimePicker label="Start Time" value={form.startTime || null} onChange={(v) => set('startTime', v)} ampm={false} slotProps={{ textField: { fullWidth: true } }} />
          <TimePicker label="End Time"   value={form.endTime   || null} onChange={(v) => set('endTime',   v)} ampm={false} slotProps={{ textField: { fullWidth: true } }} />
        </Box>
        {error && <Alert severity="error">{error}</Alert>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function LogsReviewPage() {
  const [view, setView]           = useState('day');
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [logs, setLogs]           = useState([]);
  const [monthData, setMonthData] = useState([]);
  const [loading, setLoading]     = useState(false);
  const [editLog, setEditLog]     = useState(null);
  const [deleteId, setDeleteId]   = useState(null);

  const year  = selectedDate.year();
  const month = selectedDate.month() + 1;

  const fetchDay = useCallback(async (date) => {
    setLoading(true);
    try {
      const { data } = await client.get('/api/logs', { params: { date: date.format('YYYY-MM-DD') } });
      setLogs(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMonth = useCallback(async (y, m) => {
    setLoading(true);
    try {
      const { data } = await client.get('/api/logs', { params: { year: y, month: m } });
      setMonthData(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (view === 'day')   fetchDay(selectedDate);
    if (view === 'month') fetchMonth(year, month);
  }, [view, selectedDate, year, month, fetchDay, fetchMonth]);

  const handleDelete = async () => {
    try {
      await client.delete(`/api/logs/${deleteId}`);
      setDeleteId(null);
      fetchDay(selectedDate);
    } catch {
      setDeleteId(null);
    }
  };

  const totalMinutes = logs.reduce((s, l) => s + (l.duration_minutes || 0), 0);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" fontWeight={700}>Time Logs</Typography>
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(_, v) => v && setView(v)}
          size="small"
        >
          <ToggleButton value="day">Day</ToggleButton>
          <ToggleButton value="month">Month</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Navigation */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <IconButton onClick={() => setSelectedDate((d) => view === 'day' ? d.subtract(1, 'day') : d.subtract(1, 'month'))}>
          <ChevronLeftIcon />
        </IconButton>

        {view === 'day' ? (
          <DatePicker
            value={selectedDate}
            onChange={(v) => v && setSelectedDate(v)}
            format="DD-MM-YYYY"
            slotProps={{ textField: { size: 'small', sx: { width: 160 } } }}
          />
        ) : (
          <Typography variant="subtitle1" fontWeight={600} sx={{ minWidth: 130, textAlign: 'center' }}>
            {selectedDate.format('MMMM YYYY')}
          </Typography>
        )}

        <IconButton onClick={() => setSelectedDate((d) => view === 'day' ? d.add(1, 'day') : d.add(1, 'month'))}>
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {loading && <Box sx={{ textAlign: 'center', py: 4 }}><CircularProgress /></Box>}

      {!loading && view === 'day' && (
        <>
          {logs.length === 0 ? (
            <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
              No logs for this day.
            </Typography>
          ) : (
            <Paper variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Category</TableCell>
                    <TableCell>Activity</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Start</TableCell>
                    <TableCell>End</TableCell>
                    <TableCell>Duration</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {logs.map((log) => (
                    <TableRow key={log.id} hover>
                      <TableCell><Chip label={log.category} size="small" /></TableCell>
                      <TableCell>{log.activity_name}</TableCell>
                      <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        <Tooltip title={log.description || ''}><span>{log.description || '—'}</span></Tooltip>
                      </TableCell>
                      <TableCell>{fmtTime(log.start_time)}</TableCell>
                      <TableCell>{fmtTime(log.end_time)}</TableCell>
                      <TableCell>{minutesToHHMM(log.duration_minutes)}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => setEditLog(log)}><EditIcon fontSize="small" /></IconButton>
                        <IconButton size="small" color="error" onClick={() => setDeleteId(log.id)}><DeleteIcon fontSize="small" /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={5} sx={{ fontWeight: 700 }}>Total</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>{minutesToHHMM(totalMinutes)}</TableCell>
                    <TableCell />
                  </TableRow>
                </TableFooter>
              </Table>
            </Paper>
          )}
        </>
      )}

      {!loading && view === 'month' && (
        <MonthView year={year} month={month} monthData={monthData} />
      )}

      {/* Edit dialog */}
      <EditDialog
        log={editLog}
        open={!!editLog}
        onClose={() => setEditLog(null)}
        onSaved={() => { setEditLog(null); fetchDay(selectedDate); }}
      />

      {/* Delete confirmation */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete Log</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this log entry?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
