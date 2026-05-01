import { useState } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button,
  Grid, Alert, Snackbar,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';
import client from '../api/client';

const DURATION_RE = /^\d{1,3}:\d{2}$/;

function minutesToHHMM(mins) {
  const h = Math.floor(mins / 60).toString().padStart(2, '0');
  const m = (mins % 60).toString().padStart(2, '0');
  return `${h}:${m}`;
}

function parseHHMM(str) {
  const [h, m] = str.split(':').map(Number);
  return h * 60 + m;
}

const emptyForm = {
  category:     '',
  activityName: '',
  description:  '',
  date:         dayjs(),
  startTime:    null,
  endTime:      null,
  duration:     '',
};

export default function AddLogPage() {
  const [form, setForm]     = useState(emptyForm);
  const [error, setError]   = useState('');
  const [saving, setSaving] = useState(false);
  const [snack, setSnack]   = useState(false);

  const day = form.date ? form.date.format('dddd') : '';

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleDateChange = (val) => set('date', val);

  const handleStartTimeChange = (val) => {
    setForm((prev) => {
      const updated = { ...prev, startTime: val };
      if (val && prev.endTime) {
        const diff = prev.endTime.diff(val, 'minute');
        if (diff > 0) {
          updated.duration = minutesToHHMM(diff);
          updated.error = '';
        } else {
          updated.duration = '';
        }
      }
      return updated;
    });
    setError('');
  };

  const handleEndTimeChange = (val) => {
    setForm((prev) => {
      const updated = { ...prev, endTime: val };
      if (val && prev.startTime) {
        const diff = val.diff(prev.startTime, 'minute');
        if (diff <= 0) {
          setError('End time must be after start time on the same day.');
          updated.duration = '';
        } else {
          setError('');
          updated.duration = minutesToHHMM(diff);
        }
      }
      return updated;
    });
  };

  const handleDurationChange = (e) => {
    const val = e.target.value;
    set('duration', val);
    if (!DURATION_RE.test(val)) return;

    const totalMins = parseHHMM(val);
    if (totalMins <= 0) return;

    if (form.startTime) {
      const computed = form.startTime.add(totalMins, 'minute');
      if (computed.date() !== form.startTime.date() || computed.month() !== form.startTime.month()) {
        setError('Duration would push end time past midnight. Split into two entries.');
        return;
      }
      setError('');
      setForm((prev) => ({ ...prev, duration: val, endTime: computed }));
    }
  };

  const validate = () => {
    if (!form.category.trim())     return 'Category is required.';
    if (!form.activityName.trim()) return 'Activity Name is required.';
    if (!form.date)                return 'Date is required.';
    if (!form.startTime)           return 'Start Time is required.';
    if (!form.endTime)             return 'End Time is required.';
    if (form.endTime.diff(form.startTime, 'minute') <= 0) {
      return 'End time must be after start time.';
    }
    return '';
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setSaving(true);
    try {
      await client.post('/api/logs', {
        category:         form.category.trim(),
        activity_name:    form.activityName.trim(),
        description:      form.description.trim() || null,
        log_date:         form.date.format('YYYY-MM-DD'),
        start_time:       form.startTime.format('HH:mm'),
        end_time:         form.endTime.format('HH:mm'),
        duration_minutes: form.endTime.diff(form.startTime, 'minute'),
      });

      const savedEndTime = form.endTime;
      const savedDate    = form.date;

      setForm({
        ...emptyForm,
        date:      savedDate,
        startTime: savedEndTime,
      });
      setError('');
      setSnack(true);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to save log.';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 680, mx: 'auto', mt: 2 }}>
      <Typography variant="h5" fontWeight={700} mb={3}>Add Time Log</Typography>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={2}>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Category"
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                inputProps={{ maxLength: 50 }}
                fullWidth required
                helperText={`${form.category.length}/50`}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Activity Name"
                value={form.activityName}
                onChange={(e) => set('activityName', e.target.value)}
                inputProps={{ maxLength: 100 }}
                fullWidth required
                helperText={`${form.activityName.length}/100`}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Description"
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                inputProps={{ maxLength: 500 }}
                multiline minRows={2}
                fullWidth
                helperText={`${form.description.length}/500`}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <DatePicker
                label="Date"
                value={form.date}
                onChange={handleDateChange}
                format="DD-MM-YYYY"
                slotProps={{ textField: { fullWidth: true, required: true } }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Day"
                value={day}
                disabled
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TimePicker
                label="Start Time"
                value={form.startTime}
                onChange={handleStartTimeChange}
                ampm={false}
                slotProps={{ textField: { fullWidth: true, required: true } }}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TimePicker
                label="End Time"
                value={form.endTime}
                onChange={handleEndTimeChange}
                ampm={false}
                slotProps={{ textField: { fullWidth: true, required: true } }}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                label="Duration (HH:MM)"
                value={form.duration}
                onChange={handleDurationChange}
                placeholder="e.g. 1:30"
                fullWidth
                helperText="Auto-calculated or enter manually"
              />
            </Grid>

            {error && (
              <Grid item xs={12}>
                <Alert severity="error">{error}</Alert>
              </Grid>
            )}

            <Grid item xs={12}>
              <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                disabled={saving}
                fullWidth
              >
                {saving ? 'Saving…' : 'Submit & Next'}
              </Button>
            </Grid>

          </Grid>
        </CardContent>
      </Card>

      <Snackbar
        open={snack}
        autoHideDuration={3000}
        onClose={() => setSnack(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled">Log saved! Form ready for next entry.</Alert>
      </Snackbar>
    </Box>
  );
}
