// API 응답 타입 정의
export interface KeywordData {
  rank: number
  keyword: string
  monthlySearch: string
  competition: string
  blogRatio: string
  relatedKeywords: string[]
  trendingKeywords: string[]
}

export interface KeywordsResponse {
  data: KeywordData[]
  total: number
  lastUpdated: string
}

export interface ApiError {
  message: string
  code?: string
  status?: number
}

// API 요청 파라미터 타입
export interface KeywordsParams {
  limit?: number
  category?: string
  timeRange?: 'day' | 'week' | 'month'
}

