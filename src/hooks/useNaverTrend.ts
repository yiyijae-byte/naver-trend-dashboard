import { useState } from 'react';
import { fetchTrendData } from '../utils/api';
import type { NaverTrendRequest, NaverTrendResponse } from '../types';

export const useNaverTrend = () => {
  const [data, setData] = useState<NaverTrendResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchTrend = async (request: NaverTrendRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchTrendData(request);
      setData(response);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('알 수 없는 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { data, isLoading, error, searchTrend };
};
