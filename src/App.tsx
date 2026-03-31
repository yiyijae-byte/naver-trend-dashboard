import { useState } from 'react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { TrendChart } from './components/TrendChart';
import { StatsSummary } from './components/StatsSummary';
import { useNaverTrend } from './hooks/useNaverTrend';
import { AlertCircle } from 'lucide-react';

import { SettingsModal } from './components/SettingsModal';

function App() {
  const { data, isLoading, error, searchTrend } = useNaverTrend();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen pb-12">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      
      <main className="max-w-7xl mx-auto px-4 mt-8 space-y-8">
        {/* 설명 영역 */}
        <section className="text-center py-6 animate-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-4">
            네이버 검색 인기도를 한눈에
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            원하는 주제의 검색어 트렌드를 비교하고 분석해보세요. <br className="hidden md:block"/>
            네이버 데이터랩 API의 상대적 검색량 추이를 다이나믹한 차트로 제공합니다.
          </p>
        </section>

        {/* 에러 표시 */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg flex items-start gap-3 w-full">
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-semibold">검색 오류</p>
              <p className="text-sm opacity-90">{error}</p>
            </div>
          </div>
        )}

        {/* 메인 검색 폼 */}
        <section className="animate-in slide-in-from-bottom-8 duration-700">
          <SearchForm onSearch={searchTrend} isLoading={isLoading} />
        </section>

        {/* 결과 영역 */}
        {data && data.results && data.results.length > 0 && (
          <section className="space-y-6 animate-in fade-in duration-700">
            <StatsSummary data={data} />
            <TrendChart data={data} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
