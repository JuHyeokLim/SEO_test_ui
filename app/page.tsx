"use client"

import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { KeywordBadge } from "@/components/keyword-badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { fetchTrendingKeywords } from "@/lib/api"
import { KeywordData, KeywordsParams } from "@/types/api"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [keywords, setKeywords] = useState<KeywordData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string>("")

  // 인기 검색어 데이터 로드
  const loadKeywords = async (params?: KeywordsParams) => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetchTrendingKeywords(params)
      setKeywords(response.data)
      setLastUpdated(response.lastUpdated)
    } catch (err) {
      setError(err instanceof Error ? err.message : '데이터를 불러오는데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  // 컴포넌트 마운트 시 데이터 로드
  useEffect(() => {
    loadKeywords({ limit: 20 })
  }, [])

  // 필터 변경 핸들러
  const handleFilterChange = (type: 'timeRange' | 'category', value: string) => {
    const params: KeywordsParams = { limit: 20 }
    
    if (type === 'timeRange') {
      params.timeRange = value as 'day' | 'week' | 'month'
    } else if (type === 'category') {
      params.category = value
    }
    
    loadKeywords(params)
  }
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl mb-4 text-balance" style={{
            fontWeight: '700',
            fontStyle: 'normal',
            letterSpacing: '-0.5px'
          }}>
            AI와 함께 <span className="text-[#295DFA]">SEO 인사이트</span>를 발견하세요!
          </h1>
          <SearchBar className="mt-8" />
        </div>

        {/* Real-time Keywords Section */}
        <div className="bg-card rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-1" style={{ letterSpacing: '-0.5px' }}>실시간 인기 검색어</h2>
              <p className="text-sm text-muted-foreground">
                2025.00.00 10시 기준
                {/* {lastUpdated ? new Date(lastUpdated).toLocaleString('ko-KR') : '로딩 중...'} */}
              </p>
            </div>
            <div className="flex gap-2">
              <Select defaultValue="day" onValueChange={(value) => handleFilterChange('timeRange', value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="기간" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem className="bg-white" value="day">지난 24시간</SelectItem>
                  <SelectItem className="bg-white" value="week">지난 7일</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all" onValueChange={(value) => handleFilterChange('category', value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="카테고리" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem className="bg-white" value="all">카테고리</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* 로딩 상태 */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">데이터를 불러오는 중...</p>
              </div>
            </div>
          )}

          {/* 에러 상태 */}
          {error && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <p className="text-destructive mb-4">{error}</p>
                <button 
                  onClick={() => loadKeywords({ limit: 20 })}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  다시 시도
                </button>
              </div>
            </div>
          )}

          {/* 테이블 */}
          {!loading && !error && (
            <div className="rounded-lg overflow-hidden max-w-10xl mx-auto">
              <Table className="w-full">
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-16 text-center text-[#97A2B6]">순위</TableHead>
                    <TableHead className="text-center text-[#97A2B6]">키워드</TableHead>
                    <TableHead className="text-center text-[#97A2B6]">월 검색량</TableHead>
                    <TableHead className="text-center text-[#97A2B6]">월 발행량</TableHead>
                    <TableHead className="text-center text-[#97A2B6]">블로그 포화도</TableHead>
                    <TableHead className="text-center text-[#97A2B6]">연관 키워드</TableHead>
                    <TableHead className="text-center text-[#97A2B6]">유사 키워드</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {keywords.map((item, index) => (
                    <TableRow key={index} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="text-center font-medium">{item.rank}</TableCell>
                      <TableCell className="text-center font-medium">{item.keyword}</TableCell>
                      <TableCell className="text-center">{item.monthlySearch}</TableCell>
                      <TableCell className="text-center">{item.competition}</TableCell>
                      <TableCell className="text-center">{item.blogRatio}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex gap-1 flex-wrap justify-center">
                          {item.relatedKeywords.map((kw, i) => (
                            <KeywordBadge 
                              key={i} 
                              variant="secondary"
                              className="bg-[#d4f5f3] text-[#00ACA2] transition-colors"
                            >
                              {kw}
                            </KeywordBadge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex gap-1 flex-wrap justify-center">
                          {item.trendingKeywords.map((kw, i) => (
                            <KeywordBadge
                             key={i}
                             variant="outline"
                             className="bg-[#ede9fd] text-[#9d88eb] transition-colors"
                            >
                              {kw}
                            </KeywordBadge>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
