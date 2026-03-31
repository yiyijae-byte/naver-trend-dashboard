import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { NaverTrendResponse } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Props {
  data: NaverTrendResponse | null;
}

const colors = [
  { border: '#03c75a', bg: 'rgba(3, 199, 90, 0.2)' }, // Naver Green
  { border: '#3b82f6', bg: 'rgba(59, 130, 246, 0.2)' }, // Blue
  { border: '#f59e0b', bg: 'rgba(245, 158, 11, 0.2)' }, // Amber
  { border: '#ec4899', bg: 'rgba(236, 72, 153, 0.2)' }, // Pink
  { border: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.2)' }, // Purple
];

export const TrendChart: React.FC<Props> = ({ data }) => {
  if (!data || data.results.length === 0) {
    return (
      <div className="glass-card flex flex-col items-center justify-center h-[450px] text-slate-400">
        <p>검색 조건에 맞는 데이터가 없습니다.</p>
        <p className="text-sm mt-2">상단의 폼에서 키워드를 입력하고 검색해주세요.</p>
      </div>
    );
  }

  // Extract labels (periods)
  // Assuming all results have same periods, use the first one
  const labels = data.results[0].data.map(d => d.period);

  const chartData = {
    labels,
    datasets: data.results.map((result, idx) => ({
      label: result.title,
      data: result.data.map(d => d.ratio),
      borderColor: colors[idx % colors.length].border,
      backgroundColor: colors[idx % colors.length].bg,
      borderWidth: 2,
      pointBackgroundColor: colors[idx % colors.length].border,
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: colors[idx % colors.length].border,
      pointRadius: 3,
      pointHoverRadius: 6,
      fill: true,
      tension: 0.4, // smooth lines
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#cbd5e1', // text-slate-300
          font: {
            family: "'Inter', sans-serif",
            weight: 500,
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(51, 65, 85, 0.5)',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(51, 65, 85, 0.3)',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
        }
      },
      y: {
        grid: {
          color: 'rgba(51, 65, 85, 0.3)',
          drawBorder: false,
        },
        ticks: {
          color: '#94a3b8',
        },
        min: 0,
        max: 100,
      }
    }
  };

  return (
    <div className="glass-card p-5 h-[450px]">
      <h3 className="text-lg font-bold mb-4 text-slate-100">검색 통계 추이 (상대적 수치)</h3>
      <div className="w-full h-[360px]">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};
