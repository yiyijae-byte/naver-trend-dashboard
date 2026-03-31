import React from 'react';
import { TrendingUp, Settings } from 'lucide-react';

interface Props {
  onOpenSettings: () => void;
}

export const Header: React.FC<Props> = ({ onOpenSettings }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-naver-green flex items-center justify-center text-white shadow-lg shadow-naver-green/30">
            <TrendingUp size={20} strokeWidth={2.5} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            Naver <span className="text-naver-green">Trend</span> Lab
          </h1>
        </div>
        
        <button 
          onClick={onOpenSettings}
          className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          title="API 키 설정"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};
