import React from 'react';
import type { NaverTrendResponse } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface Props {
  data: NaverTrendResponse | null;
}

export const StatsSummary: React.FC<Props> = ({ data }) => {
  if (!data || data.results.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.results.map((result, idx) => {
        const ratios = result.data.map(d => d.ratio);
        const avg = ratios.reduce((a, b) => a + b, 0) / (ratios.length || 1);
        const max = Math.max(...ratios);
        const min = Math.min(...ratios);
        
        let trend = 'neutral';
        if (ratios.length >= 2) {
          const firstHalf = ratios.slice(0, Math.floor(ratios.length/2));
          const secondHalf = ratios.slice(Math.floor(ratios.length/2));
          const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / (firstHalf.length || 1);
          const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / (secondHalf.length || 1);
          if (secondAvg > firstAvg + 5) trend = 'up';
          else if (secondAvg < firstAvg - 5) trend = 'down';
        }

        return (
          <div key={idx} className="glass-card p-5 flex flex-col relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-naver-green/5 rounded-bl-full -z-10 group-hover:bg-naver-green/10 transition-colors"></div>
            
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-bold text-lg text-slate-100">{result.title}</h4>
              <div className={`p-1.5 rounded-md ${
                trend === 'up' ? 'bg-green-500/20 text-green-400' : 
                trend === 'down' ? 'bg-red-500/20 text-red-400' : 
                'bg-slate-700 text-slate-400'
              }`}>
                {trend === 'up' ? <TrendingUp size={18} /> : 
                 trend === 'down' ? <TrendingDown size={18} /> : 
                 <Minus size={18} />}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center mt-auto">
              <div className="bg-slate-800/50 rounded-lg p-2">
                <p className="text-xs text-slate-400 mb-1">평균</p>
                <p className="font-semibold text-slate-200">{avg.toFixed(1)}</p>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-2">
                <p className="text-xs text-slate-400 mb-1">최대치</p>
                <p className="font-semibold text-green-400">{max.toFixed(1)}</p>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-2">
                <p className="text-xs text-slate-400 mb-1">최소치</p>
                <p className="font-semibold text-red-400">{min.toFixed(1)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
