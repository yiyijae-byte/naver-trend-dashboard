import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import type { NaverTrendRequest, KeywordGroup } from '../types';
import { KeywordGroupItem } from './KeywordGroupItem';
import { format, subMonths } from 'date-fns';

interface Props {
  onSearch: (request: NaverTrendRequest) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<Props> = ({ onSearch, isLoading }) => {
  const [startDate, setStartDate] = useState(format(subMonths(new Date(), 3), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [timeUnit, setTimeUnit] = useState<'date' | 'week' | 'month'>('week');
  const [device, setDevice] = useState<'all' | 'pc' | 'mo'>('all');
  const [gender, setGender] = useState<'all' | 'm' | 'f'>('all');
  const [keywordGroups, setKeywordGroups] = useState<KeywordGroup[]>([
    { groupName: '', keywords: [] }
  ]);

  const handleAddGroup = () => {
    if (keywordGroups.length < 5) {
      setKeywordGroups([...keywordGroups, { groupName: '', keywords: [] }]);
    }
  };

  const handleUpdateGroup = (index: number, updated: KeywordGroup) => {
    const newGroups = [...keywordGroups];
    newGroups[index] = updated;
    setKeywordGroups(newGroups);
  };

  const handleRemoveGroup = (index: number) => {
    const newGroups = [...keywordGroups];
    newGroups.splice(index, 1);
    setKeywordGroups(newGroups);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 검증
    const validGroups = keywordGroups.filter(g => g.groupName.trim() && g.keywords.length > 0);
    if (validGroups.length === 0) {
      alert('최소 1개의 주제어와 검색어를 입력해주세요.');
      return;
    }
    if (!startDate || !endDate) {
      alert('조회 기간을 설정해주세요.');
      return;
    }

    onSearch({
      startDate,
      endDate,
      timeUnit,
      keywordGroups: validGroups,
      ...(device !== 'all' && { device }),
      ...(gender !== 'all' && { gender }),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="glass-card p-5">
        <h3 className="text-lg font-bold mb-4 border-b border-slate-700/50 pb-2">조회 조건</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">기간 조회</label>
            <div className="flex items-center gap-2">
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="glass-input w-full text-sm p-2" required />
              <span className="text-slate-500">~</span>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="glass-input w-full text-sm p-2" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">단위</label>
            <select value={timeUnit} onChange={e => setTimeUnit(e.target.value as 'date' | 'week' | 'month')} className="glass-select w-full">
              <option value="date">일간</option>
              <option value="week">주간</option>
              <option value="month">월간</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">기기</label>
            <select value={device} onChange={e => setDevice(e.target.value as 'all' | 'pc' | 'mo')} className="glass-select w-full">
              <option value="all">전체</option>
              <option value="pc">PC</option>
              <option value="mo">모바일</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">성별</label>
            <select value={gender} onChange={e => setGender(e.target.value as 'all' | 'm' | 'f')} className="glass-select w-full">
              <option value="all">전체</option>
              <option value="m">남성</option>
              <option value="f">여성</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">주제어 설정 (최대 5개)</h3>
          {keywordGroups.length < 5 && (
            <button type="button" onClick={handleAddGroup} className="btn-outline text-sm py-1.5 px-3">
              <Plus size={16} /> 그룹 추가
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {keywordGroups.map((group, index) => (
            <KeywordGroupItem 
              key={index}
              index={index}
              group={group}
              onChange={handleUpdateGroup}
              onRemove={handleRemoveGroup}
              canRemove={keywordGroups.length > 1}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button type="submit" disabled={isLoading} className="btn-primary w-full md:w-auto px-10 py-3 text-lg">
          <Search size={20} />
          {isLoading ? '데이터 분석 중...' : '트렌드 검색'}
        </button>
      </div>
    </form>
  );
};
