import {
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip
} from 'chart.js';
import { forwardRef } from 'react';
import { Radar } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const AnchorRadarChart = forwardRef(function AnchorRadarChart({ ranked }, ref) {
  const ordered = [...ranked].sort((a, b) => a.id.localeCompare(b.id));
  const data = {
    labels: ordered.map((anchor) => anchor.shortName),
    datasets: [
      {
        label: 'Career Anchor Score',
        data: ordered.map((anchor) => anchor.score),
        backgroundColor: 'rgba(23, 162, 164, 0.18)',
        borderColor: '#0f8487',
        pointBackgroundColor: '#102b59',
        pointBorderColor: '#ffffff',
        pointHoverBackgroundColor: '#ffffff',
        pointHoverBorderColor: '#102b59',
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        min: 0,
        max: 15,
        ticks: {
          stepSize: 3,
          color: '#64748b',
          backdropColor: 'transparent'
        },
        grid: { color: '#e2e8f0' },
        angleLines: { color: '#e2e8f0' },
        pointLabels: {
          color: '#0f172a',
          font: { size: 11, weight: 600 }
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: '#334155',
          font: { weight: 600 }
        }
      }
    }
  };

  return (
    <div className="h-[330px] w-full sm:h-[420px]">
      <Radar ref={ref} data={data} options={options} />
    </div>
  );
});

export default AnchorRadarChart;
