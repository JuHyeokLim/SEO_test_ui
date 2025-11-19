"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, CheckCircle2, Clock, Code, FileText, Search, X } from "lucide-react"
import { fetchLLMLogs, fetchLLMLogDetail } from "@/lib/api"
import type { LLMCallLog, LLMLogsParams } from "@/types/api"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function LLMLogsPage() {
  const [logs, setLogs] = useState<LLMCallLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedLog, setSelectedLog] = useState<LLMCallLog | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  // 필터 상태
  const [filters, setFilters] = useState<LLMLogsParams>({
    limit: 50,
    error_only: false,
  })
  const [jobIdFilter, setJobIdFilter] = useState("")
  const [providerFilter, setProviderFilter] = useState<string>("all")
  const [functionFilter, setFunctionFilter] = useState<string>("all")

  // 로그 로드
  const loadLogs = async () => {
    try {
      setLoading(true)
      setError(null)
      const params: LLMLogsParams = {
        limit: filters.limit,
        error_only: filters.error_only,
      }
      if (jobIdFilter.trim()) params.job_id = jobIdFilter.trim()
      if (providerFilter !== "all") params.llm_provider = providerFilter
      if (functionFilter !== "all") params.function_name = functionFilter

      const response = await fetchLLMLogs(params)
      setLogs(response.logs)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "로그를 불러오는데 실패했습니다."
      setError(errorMessage)
      console.error("LLM 로그 로드 실패:", err)  // 디버깅용
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLogs()
  }, [filters])

  // 로그 상세 조회
  const handleViewDetail = async (logId: number) => {
    try {
      const detail = await fetchLLMLogDetail(logId)
      setSelectedLog(detail)
      setIsDetailOpen(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "로그 상세 정보를 불러오는데 실패했습니다.")
    }
  }

  // 필터 적용
  const handleApplyFilters = () => {
    loadLogs()
  }

  // 시간 포맷팅
  const formatTime = (timeStr: string | null) => {
    if (!timeStr) return "N/A"
    try {
      const date = new Date(timeStr)
      return date.toLocaleString("ko-KR")
    } catch {
      return timeStr
    }
  }

  // 실행 시간 포맷팅
  const formatExecutionTime = (ms: number | null) => {
    if (!ms) return "N/A"
    if (ms < 1000) return `${ms}ms`
    return `${(ms / 1000).toFixed(2)}s`
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">LLM 호출 로그</h1>
          <p className="text-muted-foreground">
            AI 프롬프트 입력, 응답, 오류 정보를 확인할 수 있습니다.
          </p>
        </div>

        {/* 필터 섹션 */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>필터</CardTitle>
            <CardDescription>로그를 필터링하여 조회하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">작업 ID</label>
                <Input
                  placeholder="job_id 입력"
                  value={jobIdFilter}
                  onChange={(e) => setJobIdFilter(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">LLM 제공자</label>
                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="gemini">Gemini</SelectItem>
                    <SelectItem value="perplexity">Perplexity</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">함수명</label>
                <Select value={functionFilter} onValueChange={setFunctionFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="extract_keywords_with_llm">키워드 추출</SelectItem>
                    <SelectItem value="_run_gemini_analysis">Gemini 분석</SelectItem>
                    <SelectItem value="_run_perplexity_fact_check">Perplexity 검증</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={handleApplyFilters} className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  필터 적용
                </Button>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.error_only}
                  onChange={(e) => setFilters({ ...filters, error_only: e.target.checked })}
                  className="rounded"
                />
                <span className="text-sm">오류만 보기</span>
              </label>
              <Select
                value={filters.limit?.toString() || "50"}
                onValueChange={(v) => setFilters({ ...filters, limit: parseInt(v) })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20">20개</SelectItem>
                  <SelectItem value="50">50개</SelectItem>
                  <SelectItem value="100">100개</SelectItem>
                  <SelectItem value="200">200개</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* 로그 목록 */}
        {loading ? (
          <div className="text-center py-12">
            <Clock className="h-8 w-8 animate-spin mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">로그를 불러오는 중...</p>
          </div>
        ) : error ? (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                <p>{error}</p>
              </div>
            </CardContent>
          </Card>
        ) : logs.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">조회된 로그가 없습니다.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {logs.map((log) => (
              <Card
                key={log.id}
                className={`cursor-pointer hover:shadow-md transition-shadow ${
                  log.error_occurred ? "border-destructive" : ""
                }`}
                onClick={() => handleViewDetail(log.id)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <Badge variant={log.error_occurred ? "destructive" : "default"}>
                          {log.error_occurred ? (
                            <X className="h-3 w-3 mr-1" />
                          ) : (
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                          )}
                          {log.llm_provider}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {log.function_name}
                        </Badge>
                        {log.model_name && (
                          <Badge variant="secondary" className="text-xs">
                            {log.model_name}
                          </Badge>
                        )}
                        {log.job_id && (
                          <Badge variant="secondary" className="font-mono text-xs">
                            {log.job_id.substring(0, 8)}...
                          </Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-muted-foreground mb-2">
                        <div>
                          <span className="font-medium text-foreground">실행 시간:</span>{" "}
                          <span className="text-muted-foreground">{formatExecutionTime(log.execution_time)}</span>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">프롬프트:</span>{" "}
                          <span className="text-muted-foreground">{log.prompt_length?.toLocaleString() || 0}자</span>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">응답:</span>{" "}
                          <span className="text-muted-foreground">{log.response_length?.toLocaleString() || 0}자</span>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">호출 시간:</span>{" "}
                          <span className="text-muted-foreground">{formatTime(log.called_at)}</span>
                        </div>
                      </div>
                      {log.error_occurred && log.error_message && (
                        <div className="mt-3 p-2 bg-destructive/10 rounded text-sm text-destructive">
                          <strong>오류:</strong> {log.error_type} - {log.error_message.substring(0, 150)}
                          {log.error_message.length > 150 && "..."}
                        </div>
                      )}
                    </div>
                    <Button variant="ghost" size="sm" className="shrink-0" onClick={(e) => {
                      e.stopPropagation()
                      handleViewDetail(log.id)
                    }}>
                      상세 보기
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* 로그 상세 다이얼로그 */}
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="!max-w-5xl max-h-[90vh] overflow-hidden flex flex-col bg-white dark:bg-gray-900">
            <DialogHeader>
              <DialogTitle>LLM 호출 로그 상세</DialogTitle>
              <DialogDescription>
                로그 ID: {selectedLog?.id} | {selectedLog?.llm_provider} | {selectedLog?.function_name}
              </DialogDescription>
            </DialogHeader>
            {selectedLog && (
              <Tabs defaultValue="prompt" className="w-full flex-1 flex flex-col overflow-hidden">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="prompt">프롬프트</TabsTrigger>
                  <TabsTrigger value="response">응답</TabsTrigger>
                  <TabsTrigger value="parsed">파싱 결과</TabsTrigger>
                  <TabsTrigger value="error">오류</TabsTrigger>
                </TabsList>
                <TabsContent value="prompt" className="space-y-4 flex-1 overflow-hidden flex flex-col">
                  <div className="flex-1 overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">입력 프롬프트</h3>
                      <Badge variant="outline">{selectedLog.prompt_length?.toLocaleString() || 0}자</Badge>
                    </div>
                    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-auto text-sm flex-1 whitespace-pre-wrap break-words text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700">
                      {selectedLog.prompt_text || "프롬프트가 없습니다."}
                    </pre>
                  </div>
                </TabsContent>
                <TabsContent value="response" className="space-y-4 flex-1 overflow-hidden flex flex-col">
                  <div className="flex-1 overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">LLM 응답</h3>
                      <Badge variant="outline">{selectedLog.response_length?.toLocaleString() || 0}자</Badge>
                    </div>
                    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-auto text-sm flex-1 whitespace-pre-wrap break-words text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700">
                      {selectedLog.response_text || "응답이 없습니다."}
                    </pre>
                  </div>
                </TabsContent>
                <TabsContent value="parsed" className="space-y-4 flex-1 overflow-hidden flex flex-col">
                  <div className="flex-1 overflow-hidden flex flex-col">
                    <h3 className="font-semibold mb-2">파싱된 결과</h3>
                    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-auto text-sm flex-1 whitespace-pre-wrap break-words text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700">
                      {selectedLog.response_parsed
                        ? JSON.stringify(selectedLog.response_parsed, null, 2)
                        : "파싱된 결과가 없습니다."}
                    </pre>
                  </div>
                </TabsContent>
                <TabsContent value="error" className="space-y-4 flex-1 overflow-hidden flex flex-col">
                  {selectedLog.error_occurred ? (
                    <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
                      <div>
                        <h3 className="font-semibold mb-2 text-destructive">오류 타입</h3>
                        <p className="bg-destructive/10 p-3 rounded-lg">{selectedLog.error_type || "N/A"}</p>
                      </div>
                      <div className="flex-1 overflow-hidden flex flex-col">
                        <h3 className="font-semibold mb-2 text-destructive">오류 메시지</h3>
                        <pre className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg overflow-auto text-sm flex-1 whitespace-pre-wrap break-words text-red-900 dark:text-red-100 border border-red-200 dark:border-red-800">
                          {selectedLog.error_message || "N/A"}
                        </pre>
                      </div>
                      {selectedLog.error_traceback && (
                        <div className="flex-1 overflow-hidden flex flex-col">
                          <h3 className="font-semibold mb-2 text-destructive">스택 트레이스</h3>
                          <pre className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg overflow-auto text-xs flex-1 whitespace-pre-wrap break-words text-red-900 dark:text-red-100 border border-red-200 dark:border-red-800">
                            {selectedLog.error_traceback}
                          </pre>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
                      <p>오류가 발생하지 않았습니다.</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            )}
            <div className="mt-4 pt-4 border-t space-y-2 text-sm text-muted-foreground">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <strong>실행 시간:</strong> {formatExecutionTime(selectedLog?.execution_time || null)}
                </div>
                <div>
                  <strong>모델:</strong> {selectedLog?.model_name || "N/A"}
                </div>
                <div>
                  <strong>Temperature:</strong> {selectedLog?.temperature || "N/A"}
                </div>
                <div>
                  <strong>호출 시간:</strong> {formatTime(selectedLog?.called_at || null)}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}

