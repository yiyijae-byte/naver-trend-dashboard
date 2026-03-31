export interface KeywordGroup {
  groupName: string;
  keywords: string[];
}

export interface NaverTrendRequest {
  startDate: string; // yyyy-mm-dd
  endDate: string; // yyyy-mm-dd
  timeUnit: 'date' | 'week' | 'month';
  keywordGroups: KeywordGroup[];
  device?: 'pc' | 'mo' | 'all';
  ages?: string[]; // '1' ~ '11'
  gender?: 'm' | 'f' | 'all';
}

export interface TrendDataPoint {
  period: string; // yyyy-mm-dd
  ratio: number;
}

export interface TrendResult {
  title: string;
  keywords: string[];
  data: TrendDataPoint[];
}

export interface NaverTrendResponse {
  startDate: string;
  endDate: string;
  timeUnit: string;
  results: TrendResult[];
}
