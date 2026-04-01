import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const MoodTracker: React.FC = () => {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Mood',
      data: [3, 4, 2, 5, 4, 3, 5],
      fill: true,
      backgroundColor: (ctx: any) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 250);
        gradient.addColorStop(0, 'rgba(122, 171, 122, 0.25)');
        gradient.addColorStop(1, 'rgba(122, 171, 122, 0.02)');
        return gradient;
      },
      borderColor: '#7aab7a',
      borderWidth: 2.5,
      tension: 0.45,
      pointBackgroundColor: '#7aab7a',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
    }],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#fff', titleColor: '#1a1a2e', bodyColor: '#4a4a6a',
        borderColor: '#c5dac5', borderWidth: 1, padding: 12, cornerRadius: 10,
        displayColors: false, titleFont: { weight: '600' },
        callbacks: {
          label: (ctx: any) => {
            const moods = ['Low', 'Down', 'Neutral', 'Good', 'Excellent'];
            return `Mood: ${moods[ctx.raw - 1]}`;
          },
        },
      },
    },
    scales: {
      y: {
        min: 1, max: 5,
        ticks: {
          stepSize: 1, font: { size: 11, family: 'Outfit' }, color: '#8888a8',
          callback: (v: any) => ['Low', 'Down', 'Neutral', 'Good', '✨'][v - 1],
        },
        grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
      },
      x: {
        ticks: { font: { size: 11, family: 'Outfit' }, color: '#8888a8' },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="glass" style={{ padding: '24px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, var(--sage-100), var(--sage-200))',
            color: 'var(--sage-500)',
          }}>
            <TrendingUp size={18} />
          </div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 0 }}>Mood Journey</h3>
        </div>
        <span style={{
          fontSize: '0.75rem', fontWeight: 600, padding: '4px 12px',
          borderRadius: 'var(--radius-full)', background: 'var(--sage-50)',
          color: 'var(--sage-500)', border: '1px solid var(--sage-100)',
        }}>
          This Week
        </span>
      </div>
      <div style={{ height: 220 }}>
        <Line data={data} options={options} />
      </div>
      <div style={{
        marginTop: 16, display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '12px 16px', borderRadius: 'var(--radius-md)',
        background: 'var(--sage-50)', border: '1px solid var(--sage-100)',
      }}>
        <p style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 0 }}>
          Latest: <span style={{ color: 'var(--sage-400)', fontWeight: 700 }}>Excellent ✨</span>
        </p>
        <button className="btn btn-primary" style={{
          padding: '6px 16px', fontSize: '0.78rem', borderRadius: 'var(--radius-full)',
        }}>
          Log Mood
        </button>
      </div>
    </div>
  );
};

export default MoodTracker;
