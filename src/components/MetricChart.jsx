import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MetricChart = ({ 
  data = [], 
  title, 
  value, 
  change, 
  changeType = 'percentage',
  className = '' 
}) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  const isPositive = change > 0;
  const isNegative = change < 0;

  return (
    <div className={`metric-chart ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-2xl font-bold">{value}</span>
            {change !== undefined && (
              <div className={`flex items-center text-sm ${
                isPositive ? 'text-green-400' : isNegative ? 'text-red-400' : 'text-slate-400'
              }`}>
                {isPositive && <TrendingUp className="w-4 h-4 mr-1" />}
                {isNegative && <TrendingDown className="w-4 h-4 mr-1" />}
                {Math.abs(change)}{changeType === 'percentage' ? '%' : ''}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {data.length > 0 && (
        <div className="chart-container">
          <div className="chart-bars">
            {data.map((item, index) => {
              const height = ((item.value - minValue) / range) * 100;
              return (
                <div key={index} className="chart-bar-container">
                  <div 
                    className="chart-bar"
                    style={{ height: `${Math.max(height, 5)}%` }}
                  >
                    <div className="chart-bar-fill"></div>
                  </div>
                  <span className="chart-label">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MetricChart;
