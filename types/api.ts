// API 응답 타입 정의
export interface KeywordData {
  id: number
  rank: number
  keyword: string
  search_volume: number | null
  publish_volume: number | null
  blog_saturation: number | null
  related_keywords: string[]
  trend_keywords: string[]
  collected_at: string
}

export interface KeywordsResponse {
  data: KeywordData[]
  total: number
  last_updated: string | null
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

// 콘텐츠 진단 관련 타입
export interface ContentDiagnosisRequest {
  url: string
}

export interface ContentDiagnosisStartResponse {
  job_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  message: string
}

export interface ContentDiagnosisStatusResponse {
  job_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  current_step?: string
  error_message?: string
}

export interface BasicInfo {
  title: string
  metaDescription: string
  thumbnail: string
  publishDate: string
  author: string
  contentRating: string
}

export interface GoogleTopKeyword {
  rank: number
  keyword: string
  volume: string
}

export interface ContentIssue {
  id: number
  title: string
  description: string
  improvements: string[]
  section_identifier?: string  // 섹션 식별자 (H2, H3 태그 등)
}

export interface ContentScoreIssue {
  label: string
  description: string
}

export interface ContentScore {
  overall: number
  issues: ContentScoreIssue[]
  strengths?: string[]  // 강점 목록
  weaknesses?: string[]  // 단점 목록
  improvements?: string[]  // 개선 방법 목록
}

export interface ContentDiagnosisResponse {
  url: string
  basicInfo?: BasicInfo
  googleTopKeywords?: GoogleTopKeyword[]
  contentIssues?: ContentIssue[]
  contentScore?: ContentScore
  fullHtmlContent?: string  // 전체 HTML 원문 (마우스 오버 매핑용)
}

// LLM 로그 관련 타입
export interface LLMCallLog {
  id: number
  job_id: string | null
  llm_provider: string
  function_name: string
  prompt_text: string | null
  prompt_length: number | null
  response_text: string | null
  response_length: number | null
  response_parsed: any
  error_occurred: boolean
  error_type: string | null
  error_message: string | null
  error_traceback: string | null
  execution_time: number | null
  model_name: string | null
  temperature: string | null
  called_at: string | null
  created_at?: string | null
}

export interface LLMLogsResponse {
  logs: LLMCallLog[]
  total: number
}

export interface LLMLogsParams {
  job_id?: string
  limit?: number
  llm_provider?: string
  function_name?: string
  error_only?: boolean
}

