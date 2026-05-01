import { useState, useEffect } from 'react';
import {
  Box, Typography, ToggleButtonGroup, ToggleButton,
  CircularProgress, Alert, Paper,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  Chart as ChartJS,
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import dayjs from 'dayjs';
import client from '../api/client';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const COLORS = [
  '#4e79a7','#f28e2b','#e15759','#76b7b2','#59a14f',
  '#edc948','#b07aa1','#ff9da7','#9c755f','#bab0ac',
];

export default function AnalyticsPage() {
  const [fromDate, setFromDate] = useState(dayjs().subtract(30, 'day'));
  const [toDate,   setToDate]   = useState(dayjs());
  const [groupBy,  setGroupBy]  = useState('activity');
  const [chartType, setChartType] = useState('pie');
  const [data,     setData]     = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  useEffect(() => {
    if (!fromDate || !toDate) return;
    const fetch = async () => {
      setLoading(true);
      setError('');
      try {
        const { data: rows } = await client.get('/api/analytics', {
          params: {
            from:    fromDate.format('YYYY-MM-DD'),
            to:      toDate.format('YYYY-MM-DD'),
            groupBy,
          },
        });
        setData(rows);
      } catch {
        setError('Failed to load analytics data.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [fromDate, toDate, groupBy]);

  const labels  = data.map((d) => d.group_label);
  const hours   = data.map((d) => +(d.total_minutes / 60).toFixed(2));
  const bgColors = data.map((_, i) => COLORS[i % COLORS.length]);

  const pieData = {
    labels: data.map((d) => `${d.group_label} (${(d.total_minutes / 60).toFixed(1)}h)`),
    datasets: [{ data: hours, backgroundColor: bgColors }],
  };

  const barData = {
    labels,
    datasets: [{
      label: 'Hours',
      data: hours,
      backgroundColor: bgColors,
    }],
  };

  const barOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { title: { display: true, text: 'Hours' }, beginAtZero: true } },
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={3}>Analytics</Typography>

      {/* Controls */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4, alignItems: 'center' }}>
        <DatePicker
          label="From"
          value={fromDate}
          onChange={(v) => v && setFromDate(v)}
          format="DD-MM-YYYY"
          slotProps={{ textField: { size: 'small' } }}
        />
        <DatePicker
          label="To"
          value={toDate}
          onChange={(v) => v && setToDate(v)}
          format="DD-MM-YYYY"
          slotProps={{ textField: { size: 'small' } }}
        />

        <ToggleButtonGroup
          value={groupBy}
          exclusive
          onChange={(_, v) => v && setGroupBy(v)}
          size="small"
        >
          <ToggleButton value="activity">By Activity</ToggleButton>
          <ToggleButton value="category">By Category</ToggleButton>
        </ToggleButtonGroup>

        <ToggleButtonGroup
          value={chartType}
          exclusive
          onChange={(_, v) => v && setChartType(v)}
          size="small"
        >
          <ToggleButton value="pie">Pie</ToggleButton>
          <ToggleButton value="bar">Bar</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {loading && <Box sx={{ textAlign: 'center', py: 6 }}><CircularProgress /></Box>}
      {error   && <Alert severity="error">{error}</Alert>}

      {!loading && !error && data.length === 0 && (
        <Typography color="text.secondary" sx={{ textAlign: 'center', py: 6 }}>
          No data found for the selected range.
        </Typography>
      )}

      {!loading && data.length > 0 && (
        <Paper variant="outlined" sx={{ p: 3, maxWidth: 700, mx: 'auto' }}>
          {chartType === 'pie' ? (
            <Pie data={pieData} options={{ responsive: true }} />
          ) : (
            <Bar data={barData} options={barOptions} />
          )}
        </Paper>
      )}
    </Box>
  );
}
