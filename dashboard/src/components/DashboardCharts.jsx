import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export const TemperatureHistory = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#94a3b8',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 12,
        displayColors: false,
      }
    },
    scales: {
      x: { 
        grid: { display: false },
        ticks: { color: '#64748b', font: { size: 10 } }
      },
      y: { 
        grid: { color: 'rgba(71, 85, 105, 0.1)' },
        ticks: { color: '#64748b', font: { size: 10 } }
      }
    }
  };

  const safeData = (data && data.length > 0) ? data : [{ time: '--', value: 0 }];

  const chartData = {
    labels: safeData.map(d => d.time),
    datasets: [{
      fill: true,
      data: safeData.map(d => d.value),
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      tension: 0.4,
      pointRadius: 0,
    }]
  };

  return <div className="h-48"><Line options={options} data={chartData} /></div>;
};

export const EnergyConsumption = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { grid: { display: false }, ticks: { display: false } },
      y: { grid: { display: false }, ticks: { display: false } }
    }
  };

  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [{
      data: data,
      backgroundColor: '#f59e0b',
      borderRadius: 4,
      barThickness: 6,
    }]
  };

  return <div className="h-12"><Bar options={options} data={chartData} /></div>;
};
