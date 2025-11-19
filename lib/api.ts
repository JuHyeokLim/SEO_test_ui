import { KeywordsResponse, KeywordsParams, ApiError, ContentDiagnosisRequest, ContentDiagnosisResponse, ContentDiagnosisStartResponse, ContentDiagnosisStatusResponse, LLMLogsResponse, LLMLogsParams, LLMCallLog } from '@/types/api'

// API 기본 URL 설정
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

/**
 * 실시간 인기 검색어 목록을 가져오는 함수
 * @param params 검색어 조회 파라미터
 * @returns Promise<KeywordsResponse>
 */
export async function fetchTrendingKeywords(params?: KeywordsParams): Promise<KeywordsResponse> {
  try {
    const queryParams = new URLSearchParams()
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    
    const response = await fetch(`${API_BASE_URL}/trending?${queryParams}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: KeywordsResponse = await response.json()
    return data
  } catch (error) {
    console.error('Failed to fetch trending keywords:', error)
    throw new Error('인기 검색어를 불러오는데 실패했습니다.')
  }
}

/**
 * 특정 키워드의 상세 정보를 가져오는 함수
 * @param keyword 키워드
 * @returns Promise<KeywordData>
 */
//export async function fetchKeywordAnalysis(keyword: string): Promise<KeywordData> {
//  try {
    // 실제 API 연결 시 사용
    /*
    const response = await fetch(`${API_BASE_URL}/keywords/analysis/${encodeURIComponent(keyword)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: KeywordData = await response.json()
    return data
    */

    // Mock 데이터 반환
//    throw new Error('키워드 분석 API는 아직 구현되지 않았습니다.')
//  } catch (error) {
 //   console.error('Failed to fetch keyword analysis:', error)
 //   throw error
 // }
//}

/**
 * 콘텐츠 진단을 시작하는 함수 (비동기)
 * @param request 진단 요청 데이터 (URL 포함)
 * @returns Promise<ContentDiagnosisStartResponse> Job ID 반환
 */
export async function startContentDiagnosis(request: ContentDiagnosisRequest): Promise<ContentDiagnosisStartResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/content-diagnosis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.detail || errorData.message || `HTTP error! status: ${response.status}`)
    }

    const data: ContentDiagnosisStartResponse = await response.json()
    return data
  } catch (error) {
    console.error('Failed to start content diagnosis:', error)
    throw error instanceof Error ? error : new Error('콘텐츠 진단을 시작하는데 실패했습니다.')
  }
}

/**
 * 콘텐츠 진단 상태를 조회하는 함수
 * @param jobId Job ID
 * @returns Promise<ContentDiagnosisStatusResponse>
 */
export async function getContentDiagnosisStatus(jobId: string): Promise<ContentDiagnosisStatusResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/content-diagnosis/status/${jobId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.detail || errorData.message || `HTTP error! status: ${response.status}`)
    }

    const data: ContentDiagnosisStatusResponse = await response.json()
    return data
  } catch (error) {
    console.error('Failed to get content diagnosis status:', error)
    throw error instanceof Error ? error : new Error('콘텐츠 진단 상태를 조회하는데 실패했습니다.')
  }
}

/**
 * 콘텐츠 진단 결과를 조회하는 함수
 * @param jobId Job ID
 * @returns Promise<ContentDiagnosisResponse>
 */
export async function fetchContentDiagnosis(jobId: string): Promise<ContentDiagnosisResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/content-diagnosis/result/${jobId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.detail || errorData.message || `HTTP error! status: ${response.status}`)
    }

    const data: ContentDiagnosisResponse = await response.json()
    return data
  } catch (error) {
    console.error('Failed to fetch content diagnosis:', error)
    throw error instanceof Error ? error : new Error('콘텐츠 진단 결과를 조회하는데 실패했습니다.')
  }
}

/**
 * API 연결 상태를 확인하는 함수
 * @returns Promise<boolean>
 */
export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    })
    return response.ok
  } catch (error) {
    console.error('API health check failed:', error)
    return false
  }
}

/**
 * LLM 호출 로그 목록을 가져오는 함수
 * @param params 로그 조회 파라미터
 * @returns Promise<LLMLogsResponse>
 */
export async function fetchLLMLogs(params?: LLMLogsParams): Promise<LLMLogsResponse> {
  try {
    const queryParams = new URLSearchParams()
    if (params?.job_id) queryParams.append('job_id', params.job_id)
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    if (params?.llm_provider) queryParams.append('llm_provider', params.llm_provider)
    if (params?.function_name) queryParams.append('function_name', params.function_name)
    if (params?.error_only) queryParams.append('error_only', params.error_only.toString())

    const url = `${API_BASE_URL}/admin/llm-logs?${queryParams}`
    console.log('Fetching LLM logs from:', url)
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error Response:', errorText)
      let errorMessage = `HTTP error! status: ${response.status}`
      try {
        const errorData = JSON.parse(errorText)
        errorMessage = errorData.detail || errorData.message || errorMessage
      } catch {
        errorMessage = errorText || errorMessage
      }
      throw new Error(errorMessage)
    }

    const data: LLMLogsResponse = await response.json()
    console.log('LLM logs fetched successfully:', data.total, 'logs')
    return data
  } catch (error) {
    console.error('Failed to fetch LLM logs:', error)
    throw error instanceof Error ? error : new Error('LLM 로그를 불러오는데 실패했습니다.')
  }
}

/**
 * 특정 LLM 호출 로그 상세 정보를 가져오는 함수
 * @param logId 로그 ID
 * @returns Promise<LLMCallLog>
 */
export async function fetchLLMLogDetail(logId: number): Promise<LLMCallLog> {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/llm-logs/${logId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: LLMCallLog = await response.json()
    return data
  } catch (error) {
    console.error('Failed to fetch LLM log detail:', error)
    throw new Error('LLM 로그 상세 정보를 불러오는데 실패했습니다.')
  }
}
