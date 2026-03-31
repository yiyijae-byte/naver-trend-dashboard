import React, { useState } from 'react';
import { X, Plus, Hash } from 'lucide-react';
import type { KeywordGroup } from '../types';

interface Props {
  index: number;
  group: KeywordGroup;
  onChange: (index: number, updated: KeywordGroup) => void;
  onRemove: (index: number) => void;
  canRemove: boolean;
}

export const KeywordGroupItem: React.FC<Props> = ({ index, group, onChange, onRemove, canRemove }) => {
  const [keywordInput, setKeywordInput] = useState('');

  const handleGroupNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(index, { ...group, groupName: e.target.value });
  };

  const addKeyword = () => {
    const trimmed = keywordInput.trim();
    if (trimmed && !group.keywords.includes(trimmed)) {
      onChange(index, { ...group, keywords: [...group.keywords, trimmed] });
      setKeywordInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addKeyword();
    }
  };

  const removeKeyword = (kIndex: number) => {
    const newKeywords = [...group.keywords];
    newKeywords.splice(kIndex, 1);
    onChange(index, { ...group, keywords: newKeywords });
  };

  return (
    <div className="glass-card p-4 space-y-3 relative group transition-all">
      {canRemove && (
        <button 
          type="button"
          onClick={() => onRemove(index)}
          className="absolute top-3 right-3 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
          title="그룹 삭제"
        >
          <X size={18} />
        </button>
      )}
      
      <div>
         <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">주제어 (그룹명)</label>
         <input 
            type="text" 
            placeholder="예: 아이폰"
            className="bg-transparent border-b border-slate-600 focus:border-naver-green w-full py-1 text-slate-100 focus:outline-none transition-colors"
            value={group.groupName}
            onChange={handleGroupNameChange}
         />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">포함될 검색어들</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="검색어 입력 후 엔터"
            className="glass-input flex-1 text-sm py-1.5"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button 
            type="button" 
            onClick={addKeyword}
            className="bg-slate-700 hover:bg-slate-600 px-3 rounded-lg flex items-center justify-center transition-colors text-slate-300 hover:text-white"
          >
            <Plus size={16} />
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3">
          {group.keywords.map((kw, i) => (
             <span key={i} className="inline-flex items-center gap-1 bg-naver-dark/50 border border-slate-600/50 text-slate-300 text-xs px-2.5 py-1 rounded-full">
               <Hash size={12} className="text-naver-green" />
               {kw}
               <button type="button" onClick={() => removeKeyword(i)} className="hover:text-red-400 ml-1">
                 <X size={12} />
               </button>
             </span>
          ))}
          {group.keywords.length === 0 && (
            <span className="text-xs text-slate-500 italic py-1">입력된 검색어가 없습니다.</span>
          )}
        </div>
      </div>
    </div>
  );
};
