import { KeywordsResponse, KeywordsParams, ApiError } from '@/types/api'

// API 기본 URL 설정
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

// 현재는 mock 데이터를 사용, 나중에 실제 API로 교체
const MOCK_DATA = [
  {
    rank: 1,
    keyword: "어쩔수가없다",
    monthlySearch: "150만",
    competition: "150만",
    blogRatio: "150만",
    relatedKeywords: ["KEY WORD", "KEY WORD"],
    trendingKeywords: ["KEY WORD", "KEY WORD"],
  },
  {
    rank: 1,
    keyword: "어쩔수가없다",
    monthlySearch: "150만",
    competition: "150만",
    blogRatio: "150만",
    relatedKeywords: ["KEY WORD", "KEY WORD"],
    trendingKeywords: ["KEY WORD", "KEY WORD"],
  },
  {
    rank: 1,
    keyword: "어쩔수가없다",
    monthlySearch: "150만",
    competition: "150만",
    blogRatio: "150만",
    relatedKeywords: ["KEY WORD", "KEY WORD"],
    trendingKeywords: ["KEY WORD", "KEY WORD"],
  },
  {
    rank: 1,
    keyword: "어쩔수가없다",
    monthlySearch: "150만",
    competition: "150만",
    blogRatio: "150만",
    relatedKeywords: ["KEY WORD", "KEY WORD"],
    trendingKeywords: ["KEY WORD", "KEY WORD"],
  },
  {
    rank: 1,
    keyword: "어쩔수가없다",
    monthlySearch: "150만",
    competition: "150만",
    blogRatio: "150만",
    relatedKeywords: ["KEY WORD", "KEY WORD"],
    trendingKeywords: ["KEY WORD", "KEY WORD"],
  },
  /*{
    rank: 2,
    keyword: "화이팅",
    monthlySearch: "120만",
    competition: "120만",
    blogRatio: "120만",
    relatedKeywords: ["응원", "격려"],
    trendingKeywords: ["힘내", "파이팅"],
  },
  {
    rank: 3,
    keyword: "오늘 날씨",
    monthlySearch: "100만",
    competition: "100만",
    blogRatio: "100만",
    relatedKeywords: ["기상청", "날씨예보"],
    trendingKeywords: ["온도", "강수확률"],
  },
  {
    rank: 4,
    keyword: "주식",
    monthlySearch: "90만",
    competition: "90만",
    blogRatio: "90만",
    relatedKeywords: ["투자", "증권"],
    trendingKeywords: ["코스피", "코스닥"],
  },
  {
    rank: 5,
    keyword: "부동산",
    monthlySearch: "85만",
    competition: "85만",
    blogRatio: "85만",
    relatedKeywords: ["아파트", "전세"],
    trendingKeywords: ["매매", "임대"],
  },
  {
    rank: 6,
    keyword: "여행",
    monthlySearch: "80만",
    competition: "80만",
    blogRatio: "80만",
    relatedKeywords: ["관광", "휴가"],
    trendingKeywords: ["해외여행", "국내여행"],
  },
  {
    rank: 7,
    keyword: "맛집",
    monthlySearch: "75만",
    competition: "75만",
    blogRatio: "75만",
    relatedKeywords: ["식당", "음식"],
    trendingKeywords: ["카페", "디저트"],
  },
  {
    rank: 8,
    keyword: "영화",
    monthlySearch: "70만",
    competition: "70만",
    blogRatio: "70만",
    relatedKeywords: ["영화관", "예고편"],
    trendingKeywords: ["드라마", "넷플릭스"],
  },
  {
    rank: 9,
    keyword: "운동",
    monthlySearch: "65만",
    competition: "65만",
    blogRatio: "65만",
    relatedKeywords: ["헬스장", "다이어트"],
    trendingKeywords: ["요가", "필라테스"],
  },
  {
    rank: 10,
    keyword: "패션",
    monthlySearch: "60만",
    competition: "60만",
    blogRatio: "60만",
    relatedKeywords: ["옷", "스타일"],
    trendingKeywords: ["쇼핑", "브랜드"],
  },*/
]

/**
 * 실시간 인기 검색어 목록을 가져오는 함수
 * @param params 검색어 조회 파라미터
 * @returns Promise<KeywordsResponse>
 */
export async function fetchTrendingKeywords(params?: KeywordsParams): Promise<KeywordsResponse> {
  try {
    // 현재는 mock 데이터 사용
    // 실제 API 연결 시 아래 주석을 해제하고 mock 데이터 부분을 제거
    /*
    const queryParams = new URLSearchParams()
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    if (params?.category) queryParams.append('category', params.category)
    if (params?.timeRange) queryParams.append('timeRange', params.timeRange)

    const response = await fetch(`${API_BASE_URL}/keywords/trending?${queryParams}`, {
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
    */

    // Mock 데이터 반환
    const limit = params?.limit || 20
    const filteredData = MOCK_DATA.slice(0, limit)
    
    return {
      data: filteredData,
      total: MOCK_DATA.length,
      lastUpdated: new Date().toISOString(),
    }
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
