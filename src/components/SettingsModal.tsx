import React, { useState, useEffect } from 'react';
import { X, Save, Key } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    if (isOpen) {
      setClientId(localStorage.getItem('naverClientId') || '');
      setClientSecret(localStorage.getItem('naverClientSecret') || '');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('naverClientId', clientId);
    localStorage.setItem('naverClientSecret', clientSecret);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="glass-card bg-slate-800 w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Key className="text-naver-green" /> API 인증키 설정
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Client ID
            </label>
            <input 
              type="text" 
              className="glass-input w-full" 
              placeholder="네이버 개발자 센터에서 발급받은 Client ID"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Client Secret
            </label>
            <input 
              type="password" 
              className="glass-input w-full" 
              placeholder="발급받은 Client Secret"
              value={clientSecret}
              onChange={(e) => setClientSecret(e.target.value)}
            />
          </div>
          <div className="pt-4 flex gap-3">
            <button onClick={onClose} className="btn-outline flex-1">
              취소
            </button>
            <button onClick={handleSave} className="btn-primary flex-1">
              <Save size={18} /> 저장하기
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">
            입력하신 키는 브라우저(로컬 스토리지)에만 안전하게 저장되며<br/>
            서버 환경 변수(.env)로 설정된 경우 무시될 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
};
