import axios from 'axios';
import type { NaverTrendRequest, NaverTrendResponse } from '../types';

// 백엔드 프록시 서버 주소 (배포 환경 변수 우선, 없으면 로컬)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const fetchTrendData = async (
  requestData: NaverTrendRequest,
  clientId?: string,
  clientSecret?: string
): Promise<NaverTrendResponse> => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // 로컬 스토리지에 저장된 값이 있거나 인자로 넘어온 경우 헤더에 추가
    const finalClientId = clientId || localStorage.getItem('naverClientId');
    const finalClientSecret = clientSecret || localStorage.getItem('naverClientSecret');

    if (finalClientId && finalClientSecret) {
      headers['x-naver-client-id'] = finalClientId;
      headers['x-naver-client-secret'] = finalClientSecret;
    }

    const response = await axios.post<NaverTrendResponse>(`${API_BASE_URL}/trend`, requestData, {
      headers,
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data?.error || '데이터를 불러오는 중 오류가 발생했습니다.');
    }
    throw new Error('서버와 통신할 수 없습니다. 프록시 서버가 켜져 있는지 확인해주세요.');
  }
};
