"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, AlertTriangle, Image as ImageIcon, HelpCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { startContentDiagnosis, getContentDiagnosisStatus, fetchContentDiagnosis } from "@/lib/api"
import type { ContentDiagnosisResponse } from "@/types/api"

export default function ContentDiagnosisPage() {
  const [url, setUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [diagnosisData, setDiagnosisData] = useState<ContentDiagnosisResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [imageError, setImageError] = useState(false)
  const [currentStep, setCurrentStep] = useState<string>("")
  const [progress, setProgress] = useState<number>(0)
  const [hoveredSection, setHoveredSection] = useState<{ issue: any; position: { x: number; y: number } } | null>(null)

  // 검색 결과 개수 포맷팅 함수
  const formatSearchVolume = (volume: number | null | undefined): string => {
    if (volume == null || volume === 0) {
      return "정보 없음"
    }
    // 천 단위로 콤마 추가하고 "+" 기호와 "개" 추가
    return `${volume.toLocaleString()}`
  }

  const handleDiagnosis = async () => {
    if (!url.trim()) return

    setIsLoading(true)
    setError(null)
    setProgress(0)
    setCurrentStep("진단 시작 중...")
    setImageError(false)
    
    // 더미 모드 활성화 (환경변수로 제어 가능)
    const USE_DUMMY = process.env.NEXT_PUBLIC_USE_DUMMY === 'true' || true // 임시로 true로 설정
    
    if (USE_DUMMY) {
      // 진행률 시뮬레이션
      const steps = [
        { progress: 10, step: "URL 크롤링 중..." },
        { progress: 25, step: "콘텐츠 추출 중..." },
        { progress: 40, step: "키워드 추출 중..." },
        { progress: 55, step: "Google 순위 확인 중..." },
        { progress: 70, step: "콘텐츠 분석 중..." },
        { progress: 85, step: "진단 결과 생성 중..." },
        { progress: 100, step: "완료!" }
      ]
      
      for (const { progress, step } of steps) {
        await new Promise(resolve => setTimeout(resolve, 600))
        setProgress(progress)
        setCurrentStep(step)
      }
      
      // 더미 데이터 설정
      const dummyData: ContentDiagnosisResponse = {
        url: url.trim(),
        basicInfo: {
          title: "블로그 SEO 최적화 완벽 가이드 - 2024년 최신 방법",
          metaDescription: "블로그를 운영하는 분들을 위한 SEO 최적화 방법을 상세히 설명합니다. 키워드 연구부터 콘텐츠 최적화까지 모든 것을 다룹니다.",
          thumbnail: "https://via.placeholder.com/400x300?text=SEO+Guide",
          publishDate: "2024-01-15",
          author: "홍길동",
          contentRating: "정보전달"
        },
        googleTopKeywords: [
          { rank: 3, keyword: "블로그 SEO", volume: "120000" },
          { rank: 5, keyword: "SEO 최적화", volume: "85000" },
          { rank: 8, keyword: "블로그 운영 가이드", volume: "65000" },
          { rank: 12, keyword: "키워드 연구 방법", volume: "45000" },
          { rank: 15, keyword: "콘텐츠 마케팅", volume: "38000" },
          { rank: 18, keyword: "구글 검색 순위", volume: "32000" },
          { rank: 22, keyword: "웹사이트 트래픽", volume: "28000" },
          { rank: 25, keyword: "메타 태그 최적화", volume: "24000" },
          { rank: 0, keyword: "온페이지 SEO", volume: "19000" },
          { rank: 0, keyword: "링크 빌딩 전략", volume: "15000" }
        ],
        contentIssues: [
          {
            id: 1,
            title: "제목과 H1 태그 불일치",
            description: "제목과 H1 태그가 일치하지 않아 검색 엔진이 콘텐츠를 제대로 인식하지 못할 수 있습니다.",
            improvements: ["제목과 H1 태그를 동일하게 수정하세요", "핵심 키워드를 포함하세요"],
            section_identifier: "<h2>SEO 최적화란?</h2>"
          },
          {
            id: 2,
            title: "메타 설명 부재",
            description: "메타 설명이 없어 검색 결과에서 클릭률이 낮을 수 있습니다.",
            improvements: ["150자 이내의 매력적인 메타 설명을 추가하세요"],
            section_identifier: "<h2>메타 태그 설정</h2>"
          },
          {
            id: 3,
            title: "외부 링크 부족",
            description: "신뢰할 수 있는 외부 출처로의 링크가 부족하여 권위성이 낮게 평가될 수 있습니다.",
            improvements: ["Google 공식 SEO 가이드 등 신뢰할 수 있는 출처로 링크를 추가하세요"],
            section_identifier: "<h2>외부 링크 활용</h2>"
          }
        ],
        contentScore: {
          overall: 75,
          issues: [
            { label: "E-E-A-T", description: "전문성과 권위성 부족" },
            { label: "가독성", description: "문단 구조 개선 필요" },
            { label: "메타데이터", description: "메타 설명 추가 필요" }
          ],
          strengths: [
            "제목과 본문의 주제 일관성이 높아 검색 의도를 명확하게 충족합니다.",
            "H2, H3 태그를 활용하여 콘텐츠가 잘 구조화되어 있습니다.",
            "핵심 키워드가 자연스럽게 배치되어 있습니다.",
            "이미지에 적절한 alt 속성이 포함되어 있어 접근성이 좋습니다."
          ],
          weaknesses: [
            "저자의 전문성과 경험을 뒷받침할 수 있는 약력 정보가 부재합니다.",
            "외부 신뢰 기관으로의 구체적인 외부 링크가 부족합니다.",
            "일부 수치 제시가 개인적 경험에 기반하며 공식 가이드라인 인용이 부족합니다."
          ],
          improvements: [
            "콘텐츠 저자의 전문성과 경험을 뒷받침할 수 있는 구체적인 약력을 추가하세요.",
            "Google의 공식 SEO 가이드 등 공신력 있는 외부 출처를 인용하고 링크를 걸어주세요.",
            "경험적 수치를 제시할 때는 보편적인 맥락을 함께 언급하세요.",
            "메타 설명을 추가하여 검색 결과에서의 클릭률을 높이세요."
          ]
        },
        fullHtmlContent: `
          <h2>SEO 최적화란?</h2>
          <p>SEO(Search Engine Optimization)는 검색 엔진 최적화를 의미합니다. 웹사이트가 검색 엔진에서 더 높은 순위를 얻을 수 있도록 최적화하는 과정입니다.</p>
          <p>SEO는 크게 <strong>온페이지 SEO</strong>와 <strong>오프페이지 SEO</strong>로 나눌 수 있습니다.</p>
          
          <h2>메타 태그 설정</h2>
          <p>메타 태그는 검색 엔진이 웹페이지를 이해하는 데 중요한 역할을 합니다.</p>
          <h3>제목 태그</h3>
          <p>제목 태그는 검색 결과에 표시되는 제목입니다. 사용자의 클릭률에 직접적인 영향을 미칩니다.</p>
          <ul>
            <li>제목은 50-60자 이내로 작성하세요</li>
            <li>핵심 키워드를 앞부분에 배치하세요</li>
            <li>각 페이지마다 고유한 제목을 사용하세요</li>
          </ul>
          
          <h2>외부 링크 활용</h2>
          <p>신뢰할 수 있는 외부 출처로의 링크는 콘텐츠의 권위성을 높여줍니다.</p>
          <p>Google의 공식 SEO 가이드나 관련 전문 기관의 자료를 참고하여 링크를 추가하는 것이 좋습니다.</p>
          
          <h2>콘텐츠 최적화</h2>
          <p>고품질의 콘텐츠는 SEO의 핵심입니다. 독자에게 유용한 정보를 제공하면서 자연스럽게 키워드를 포함해야 합니다.</p>
        `
      }
      
      setDiagnosisData(dummyData)
      setIsLoading(false)
      return
    }
    
    try {
      // 1. 진단 시작 (Job ID 받기)
      const startResponse = await startContentDiagnosis({ url: url.trim() })
      const jobId = startResponse.job_id

      // 이미 완료된 경우 바로 결과 조회
      if (startResponse.status === 'completed') {
        const data = await fetchContentDiagnosis(jobId)
        setProgress(100)
        setCurrentStep("완료!")
        setDiagnosisData(data)
        setIsLoading(false)
        return
      }

      // 2. 상태 폴링 (최대 120초)
      const maxWaitTime = 120000 // 120초
      const pollInterval = 1000 // 1초마다
      const startTime = Date.now()

      const pollStatus = async (): Promise<void> => {
        while (Date.now() - startTime < maxWaitTime) {
          await new Promise(resolve => setTimeout(resolve, pollInterval))
          
          try {
            const statusResponse = await getContentDiagnosisStatus(jobId)
            
            // 진행률 및 단계 업데이트
            setProgress(statusResponse.progress)
            if (statusResponse.current_step) {
              setCurrentStep(statusResponse.current_step)
            }

            // 완료된 경우 결과 조회
            if (statusResponse.status === 'completed') {
              const data = await fetchContentDiagnosis(jobId)
              setProgress(100)
              setCurrentStep("완료!")
              setDiagnosisData(data)
              setIsLoading(false)
              return
            }

            // 실패한 경우
            if (statusResponse.status === 'failed') {
              const errorMessage = statusResponse.error_message || "진단 작업이 실패했습니다."
              setError(errorMessage)
              setDiagnosisData(null)
              setIsLoading(false)
              return
            }
          } catch (err) {
            console.error("Status polling error:", err)
            // 폴링 에러는 계속 시도
          }
        }

        // 타임아웃
        setError("진단 작업이 시간 초과되었습니다. 나중에 다시 시도해주세요.")
        setIsLoading(false)
      }

      await pollStatus()

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "콘텐츠 진단 중 오류가 발생했습니다."
      setError(errorMessage)
      setDiagnosisData(null)
      setIsLoading(false)
      console.error("Diagnosis error:", err)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleDiagnosis()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="absolute top-0 w-screen h-70 bg-[#EDEDED] bg-cover bg-center -z-10"></div>
      <main className="container relative max-w-6xl mx-auto py-20">
        {/* URL Input Section */}

        <div className="mb-8">
          <div className="flex gap-2 mb-24">
            <div className="flex-1">
              <Input
                placeholder="https://bcho.tistory.com/1470"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                className="rounded-full h-12 border-2 border-[#295DFA] bg-white"
              />
            </div>
            <Button
              onClick={handleDiagnosis}
              disabled={isLoading}
              className="rounded-full px-6 bg-[#295DFA] hover:bg-primary/90 text-white h-12"
            >
              {isLoading ? "진단중..." : "진단하기"}
            </Button>
          </div>
        </div>

        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted-foreground font-semibold">
              {currentStep || "진단 중입니다. 잠시만 기다려주세요..."}
            </p>
            {progress > 0 && (
              <div className="mt-4 w-full max-w-md mx-auto">
                <div className="bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-primary h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{progress}%</p>
              </div>
            )}
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <div className={`flex items-center gap-2 ${progress >= 30 ? 'text-primary' : ''}`}>
                <span>{progress >= 30 ? '✓' : '○'}</span>
                <span>URL 크롤링</span>
              </div>
              <div className={`flex items-center gap-2 ${progress >= 50 ? 'text-primary' : ''}`}>
                <span>{progress >= 50 ? '✓' : '○'}</span>
                <span>키워드 추출</span>
              </div>
              <div className={`flex items-center gap-2 ${progress >= 70 ? 'text-primary' : ''}`}>
                <span>{progress >= 70 ? '✓' : '○'}</span>
                <span>Google 순위 조회</span>
              </div>
              <div className={`flex items-center gap-2 ${progress >= 90 ? 'text-primary' : ''}`}>
                <span>{progress >= 90 ? '✓' : '○'}</span>
                <span>AI 진단</span>
              </div>
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="text-center py-12">
            <AlertTriangle className="w-16 h-16 mx-auto text-destructive mb-4" />
            <p className="text-destructive font-semibold mb-2">진단 실패</p>
            <p className="text-muted-foreground">{error}</p>
          </div>
        )}

        {diagnosisData && !isLoading && (
          <div className="space-y-6">
            {/* Section 4: Content Score - 전체적인 요약 */}
            <div className="border-border rounded-lg p-6 relative bg-[#F7F7F8]">

              <div className="mb-6">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-xl font-semibold">전체적인 요약</span>
                  <div className="text-3xl font-bold text-[#295DFA]">
                    {diagnosisData.contentScore?.overall 
                      ? (diagnosisData.contentScore.overall >= 90 ? "A+" 
                         : diagnosisData.contentScore.overall >= 80 ? "A"
                         : diagnosisData.contentScore.overall >= 70 ? "B"
                         : diagnosisData.contentScore.overall >= 60 ? "C"
                         : diagnosisData.contentScore.overall >= 50 ? "D"
                         : "F")
                      : "N/A"}
                  </div>
                </div>
              </div>

              {/* 강점과 단점을 카드 형태로 구분하여 표시 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* 강점 카드 */}
                {(diagnosisData.contentScore?.strengths || []).length > 0 && (
                  <div className="bg-gradient-to-br from-green-50 to-green-100/50 border-2 border-green-300 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></div>
                      <h4 className="font-bold text-lg text-green-800">[강점]</h4>
                    </div>
                    <ul className="space-y-2">
                      {(diagnosisData.contentScore?.strengths || []).map((strength: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-green-800">
                          <span className="text-green-600 mt-0.5 font-bold flex-shrink-0">✓</span>
                          <span className="flex-1 leading-relaxed font-medium break-words whitespace-normal min-w-0">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 단점 카드 */}
                {(diagnosisData.contentScore?.weaknesses || []).length > 0 && (
                  <div className="bg-gradient-to-br from-red-50 to-red-100/50 border-2 border-red-300 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></div>
                      <h4 className="font-bold text-lg text-red-800">[단점]</h4>
                    </div>
                    <ul className="space-y-2">
                      {(diagnosisData.contentScore?.weaknesses || []).map((weakness: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-red-800">
                          <span className="text-red-600 mt-0.5 font-bold flex-shrink-0">✗</span>
                          <span className="flex-1 leading-relaxed font-medium break-words whitespace-normal min-w-0">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 개선 방법 카드 (improvement_suggestions_summary) */}
              {(diagnosisData.contentScore?.improvements || []).length > 0 && (
                <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-2 border-blue-300 rounded-xl p-5 mb-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-blue-500 shadow-sm"></div>
                    <h4 className="font-bold text-lg text-blue-800">[개선 방법]</h4>
                  </div>
                  <ul className="space-y-2">
                    {(diagnosisData.contentScore?.improvements || []).map((improvement: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-blue-800">
                        <span className="text-blue-600 mt-0.5 font-bold flex-shrink-0">→</span>
                        <span className="flex-1 leading-relaxed font-medium break-words whitespace-normal min-w-0">{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Section 1: Basic Info */}
            <div className="grid grid-cols-10 gap-6">
            <div className="border-border col-span-6 rounded-lg p-6 relative bg-[#F7F7F8] h-85">

              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span>기본 정보</span>
              </h3>

              <div className="justify-center bg-white p-4 rounded-lg border-border mb-6">
                <div className="flex gap-4">
                  {diagnosisData.basicInfo?.thumbnail && !imageError ? (
                    <img
                      src={diagnosisData.basicInfo?.thumbnail || ""}
                      alt="thumbnail"
                      className="w-24 h-24 rounded object-cover flex-shrink-0"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="w-24 h-24 rounded bg-muted flex items-center justify-center flex-shrink-0">
                      <ImageIcon className="w-10 h-10 text-muted-foreground/40" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">{diagnosisData.basicInfo?.title || ""}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2 text-[#687287]">
                      {diagnosisData.basicInfo?.metaDescription || "설명이 제공되지 않았습니다."}
                    </p>
                   
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border-border mb-6">
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex flex-col items-center text-center">
                    <p className="text-muted-foreground mb-2">매체 구분</p>
                        <Badge className="rounded-md bg-[#d4f5f3] text-[#00ACA2] transition-colors px-3 py-0.5">
                           {diagnosisData.basicInfo?.author || ""}
                        </Badge>
                      </div>
                  <div className="flex flex-col items-center text-center">
                    <p className="text-muted-foreground mb-2">콘텐츠 성격</p>
                        <Badge className="rounded-md bg-[#d4f5f3] text-[#00ACA2] transition-colors px-3 py-0.5">
                           {diagnosisData.basicInfo?.contentRating || ""}
                        </Badge>
                      </div>
                  <div className="flex flex-col items-center text-center">
                    <p className="text-muted-foreground mb-2">작성 날짜</p>
                    <p className="font-semibold">{diagnosisData.basicInfo?.publishDate || ""}</p>
                    </div>
                    </div>
                    </div>
            </div>

            {/* Section 2: Google Top Keywords */}
            <div className="border-border col-span-4 rounded-lg p-6 relative bg-[#F7F7F8] h-85 flex flex-col">

              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-bold text-xl">Google 상위 노출 현황</h3>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent side="right" className="max-w-xs">
                    <p className="text-sm">
                      해당 키워드로 Google 검색 시 이 콘텐츠가 표시되는 순위와 전체 검색 결과 수를 보여줍니다.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>

              {/* 헤더 레이블 */}
              {/* <div className="grid grid-cols-12 gap-2 text-xs text-muted-foreground mb-2 px-2 mt-3">
                <div className="col-span-2 text-center">순위</div>
                <div className="col-span-6">키워드</div>
                <div className="col-span-4 text-right">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="cursor-help">Google 순위 / 검색 결과</span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-sm">해당 키워드로 검색했을 때의 Google 순위와 전체 검색 결과 수</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div> */}

              <div className="bg-card rounded-lg border-border p-2 flex-1 overflow-y-auto" style={{ maxHeight: 'calc(100% - 7rem)' }}>
                <div className="space-y-2 pr-1">
                  {(() => {
                    // Google 검색 순위(rank) 기준으로 오름차순 정렬
                    const sortedKeywords = [...(diagnosisData.googleTopKeywords || [])].sort((a: any, b: any) => {
                      const rankA = a?.rank || 999;
                      const rankB = b?.rank || 999;
                      return rankA - rankB;
                    });

                    return sortedKeywords.map((item: any, index: number) => (
                    <div
                      key={item?.rank || index}
                        className="grid grid-cols-12 gap-2 items-center py-2 px-2 hover:bg-muted/30 rounded transition-colors"
                      >
                        {/* 왼쪽: 표시 순서 (1위, 2위, 3위...) */}
                        <div className="col-span-2 text-left">
                          <span className="font-semibold text-m text-primary">
                            {index + 1}위
                          </span>
                        </div>
                        {/* 가운데: 키워드 */}
                        <div className="col-span-6">
                          <span className="text-m font-medium">{item?.keyword || ""}</span>
                        </div>
                        {/* 오른쪽: Google 검색 순위 / 검색 결과 */}
                        <div className="col-span-4 text-right">
                          <div className="flex flex-col items-end gap-0.5">
                            <span className="text-sm text-muted-foreground text-[#97A2B6]">
                              {item?.rank != null && item.rank > 0 ? `${item.rank}위` : "순위 없음"}, {formatSearchVolume(item?.volume)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ));
                  })()}
                  {(!diagnosisData.googleTopKeywords || diagnosisData.googleTopKeywords.length === 0) && (
                    <div className="text-center text-sm text-muted-foreground py-8">
                      검색 순위 정보가 없습니다.
                    </div>
                  )}
                </div>
              </div>
            </div>
            </div>

            {/* Section 3: Content Issues (전체 HTML 원문 + 섹션별 마우스 오버) */}
            <div className="border-border rounded-lg p-6 relative bg-[#F7F7F8]">

              <h3 className="font-bold text-xl mb-4">콘텐츠 진단</h3>

              <div className="bg-white border-border rounded-lg p-4">
                {diagnosisData.fullHtmlContent ? (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">
                        💡 HTML 원문을 확인하세요. 특정 섹션에 마우스를 올리면 해당 섹션의 개선점을 확인할 수 있습니다.
                      </p>
                    </div>
                    <div className="relative">
                      <div 
                        className="max-w-none border border-gray-200 rounded-lg p-4 bg-gray-50"
                        id="full-html-content"
                        dangerouslySetInnerHTML={{ __html: diagnosisData.fullHtmlContent }}
                        onMouseMove={(e) => {
                          // 마우스 오버된 요소 찾기
                          const target = e.target as HTMLElement
                          if (!target) {
                            setHoveredSection(null)
                            return
                          }

                          // 섹션 식별자와 매칭되는 요소 찾기
                          const matchingIssue = (diagnosisData.contentIssues || []).find((issue: any) => {
                            if (!issue?.section_identifier) return false
                            
                            // section_identifier가 HTML 태그인 경우
                            if (issue.section_identifier.includes('<')) {
                              // 태그에서 텍스트 추출
                              const match = issue.section_identifier.match(/<h[23][^>]*>(.*?)<\/h[23]>/i)
                              if (match) {
                                const sectionText = match[1].trim()
                                // 현재 요소나 부모 요소에서 해당 텍스트 찾기
                                let current: HTMLElement | null = target
                                while (current && current !== e.currentTarget) {
                                  if (current.tagName?.match(/^H[23]$/i) && current.textContent?.trim() === sectionText) {
                                    return true
                                  }
                                  // H2/H3 태그의 다음 형제 요소들도 포함 (해당 섹션 전체)
                                  if (current.tagName?.match(/^H[23]$/i)) {
                                    // 같은 섹션 내의 요소인지 확인
                                    let sibling = current.nextElementSibling
                                    while (sibling) {
                                      if (sibling === target || sibling.contains(target)) {
                                        return true
                                      }
                                      // 다음 H2/H3 태그를 만나면 중단
                                      if (sibling.tagName?.match(/^H[23]$/i)) {
                                        break
                                      }
                                      sibling = sibling.nextElementSibling
                                    }
                                  }
                                  current = current.parentElement
                                }
                              }
                            } else {
                              // 텍스트만 있는 경우
                              let current: HTMLElement | null = target
                              while (current && current !== e.currentTarget) {
                                if (current.tagName?.match(/^H[23]$/i) && current.textContent?.includes(issue.section_identifier)) {
                                  return true
                                }
                                current = current.parentElement
                              }
                            }
                            return false
                          })

                          if (matchingIssue) {
                            setHoveredSection({
                              issue: matchingIssue,
                              position: { x: e.clientX, y: e.clientY }
                            })
                            // 하이라이트 효과
                            target.style.backgroundColor = 'rgba(41, 93, 250, 0.1)'
                            target.style.cursor = 'help'
                          } else {
                            setHoveredSection(null)
                            target.style.backgroundColor = ''
                            target.style.cursor = ''
                          }
                        }}
                        onMouseLeave={() => {
                          setHoveredSection(null)
                        }}
                      />
                      
                      {/* 마우스 오버 툴팁 */}
                      {hoveredSection && (
                        <div
                          className="fixed z-50 bg-white border-2 border-[#295DFA] rounded-lg shadow-xl p-4 max-w-md"
                          style={{
                            left: `${hoveredSection.position.x + 10}px`,
                            top: `${hoveredSection.position.y + 10}px`,
                            maxHeight: '80vh',
                            overflowY: 'auto'
                          }}
                        >
                          <div className="space-y-3">
                            <div>
                              <p className="text-xs font-semibold text-gray-600 mb-1">섹션</p>
                              <p className="text-sm font-semibold text-gray-800">{hoveredSection.issue?.title || ""}</p>
                            </div>
                            {hoveredSection.issue?.description && (
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">진단 내용</p>
                                <p className="text-sm text-gray-800 whitespace-pre-line">{hoveredSection.issue.description}</p>
                              </div>
                            )}
                            {(hoveredSection.issue?.improvements || []).length > 0 && (
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-2">개선 방법</p>
                                <ul className="space-y-2">
                                  {(hoveredSection.issue.improvements || []).map((tip: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                      <span className="text-[#295DFA] mt-1 font-bold">●</span>
                                      <span className="text-gray-800">{tip || ""}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* 섹션별 개선점 목록 */}
                    {(diagnosisData.contentIssues || []).length > 0 && (
                      <div className="mt-6 space-y-4">
                        <h4 className="text-base font-semibold text-gray-800">섹션별 개선점</h4>
                        {(diagnosisData.contentIssues || []).map((issue: any, index: number) => (
                          <div key={issue?.id || index} className="border border-gray-200 rounded-lg p-4 bg-white">
                            <div className="flex items-start gap-3">
                              <div className="flex-1">
                                <h5 className="text-sm font-semibold text-gray-800 mb-2">{issue?.title || ""}</h5>
                                {issue?.section_identifier && (
                                  <div className="text-xs text-gray-500 mb-2 font-mono bg-gray-50 p-2 rounded">
                                    식별자: {issue.section_identifier}
                                  </div>
                                )}
                                {issue?.description && (
                                  <p className="text-xs text-gray-600 mb-2 whitespace-pre-line">{issue.description}</p>
                                )}
                                {(issue?.improvements || []).length > 0 && (
                                  <div>
                                    <p className="text-xs font-semibold text-gray-600 mb-1">개선 방법</p>
                                    <ul className="space-y-1">
                                      {(issue.improvements || []).map((tip: string, i: number) => (
                                        <li key={i} className="flex items-start gap-2 text-xs">
                                          <span className="text-[#295DFA] mt-1">●</span>
                                          <span className="text-gray-700">{tip || ""}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (diagnosisData.contentIssues || []).length > 0 ? (
                  <div className="space-y-6">
                    {(diagnosisData.contentIssues || []).map((issue: any, index: number) => (
                      <div key={issue?.id || index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                        <div className="mb-2">
                          <h4 className="text-base font-semibold mb-3 text-gray-800">{issue?.title || ""}</h4>
                          {issue?.section_identifier && (
                            <div className="text-xs text-gray-500 mb-2 font-mono bg-gray-50 p-2 rounded">
                              섹션 식별자: {issue.section_identifier}
                            </div>
                          )}
                          {issue?.description && (
                            <p className="text-sm text-gray-700 mb-2 whitespace-pre-line">{issue.description}</p>
                          )}
                          {(issue?.improvements || []).length > 0 && (
                            <div>
                              <p className="text-xs font-semibold text-gray-600 mb-2">개선 방법</p>
                              <ul className="space-y-2">
                                {(issue.improvements || []).map((tip: string, i: number) => (
                                  <li key={i} className="flex items-start gap-2 text-sm">
                                    <span className="text-[#295DFA] mt-1 font-bold">●</span>
                                    <span className="text-gray-800">{tip || ""}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">진단 이슈가 없습니다.</p>
                  )}
              </div>
            </div>
          </div>
        )}

        {!diagnosisData && !isLoading && (
          <div className="text-center py-20">
            <AlertCircle className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">URL을 입력하고 진단하기를 클릭하세요.</p>
          </div>
        )}
      </main>
    </div>
  )
}
