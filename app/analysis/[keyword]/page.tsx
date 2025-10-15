import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { MetricCard } from "@/components/metric-card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const popularContent = [
  { rank: 1, title: "콘텐츠 제목 1", views: "500" },
  { rank: 2, title: "콘텐츠 제목 2", views: "300" },
  { rank: 3, title: "콘텐츠 제목 3", views: "200" },
  { rank: 4, title: "콘텐츠 제목 4", views: "50" },
  { rank: 5, title: "콘텐츠 제목 5", views: "10" },
]

const relatedKeywords = [
  { keyword: "키워드1", monthlySearch: "4,000", keyword2: "키워드6", monthlySearch2: "500" },
  { keyword: "키워드2", monthlySearch: "3,000", keyword2: "키워드7", monthlySearch2: "300" },
  { keyword: "키워드3", monthlySearch: "2,000", keyword2: "키워드8", monthlySearch2: "200" },
  { keyword: "키워드4", monthlySearch: "1,010", keyword2: "키워드9", monthlySearch2: "50" },
  { keyword: "키워드5", monthlySearch: "1,000", keyword2: "키워드10", monthlySearch2: "10" },
]

export default function AnalysisPage({ params }: { params: { keyword: string } }) {
  const keyword = decodeURIComponent(params.keyword)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <SearchBar className="mb-8" />

        {/* Keyword Title */}
        <div className="bg-card rounded-lg border border-border p-6 mb-6">
          <h1 className="text-3xl font-bold mb-2">{keyword}</h1>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <span>종합분석</span>
            <span>|</span>
            <span>인기 콘텐츠</span>
            <span>|</span>
            <span>연관 키워드</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="space-y-6">
          <div className="flex gap-2 bg-muted p-1 rounded-lg w-fit">
            <Button variant="default" className="rounded-md">
              종합 분석
            </Button>
            <Link href={`/content-guide?keyword=${encodeURIComponent(keyword)}`}>
              <Button variant="ghost" className="rounded-md">
                인기 콘텐츠
              </Button>
            </Link>
            <Link href={`/related-keywords?keyword=${encodeURIComponent(keyword)}`}>
              <Button variant="ghost" className="rounded-md">
                연관 키워드
              </Button>
            </Link>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <MetricCard label="난이도" value="매우 낮음" variant="success" />
            <MetricCard label="월 검색량" value="00,000회" />
            <MetricCard label="월 발행량" value="00,000개" />
            <MetricCard label="상위 노출 유지 기간" value="00일" />
            <MetricCard label="블로그 포화도" value="00 %" />
          </div>

          {/* Content Tables */}
          <div className="grid grid-cols-2 gap-6">
            {/* Popular Content */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">인기 콘텐츠 {">"}</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>콘텐츠</TableHead>
                      <TableHead className="text-right">조회수</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {popularContent.map((item) => (
                      <TableRow key={item.rank}>
                        <TableCell className="font-medium">{item.title}</TableCell>
                        <TableCell className="text-right">{item.views}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Related Keywords */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">연관 키워드 {">"}</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>키워드</TableHead>
                      <TableHead className="text-right">월 검색량</TableHead>
                      <TableHead>키워드</TableHead>
                      <TableHead className="text-right">월 검색량</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {relatedKeywords.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.keyword}</TableCell>
                        <TableCell className="text-right">{item.monthlySearch}</TableCell>
                        <TableCell className="font-medium">{item.keyword2}</TableCell>
                        <TableCell className="text-right">{item.monthlySearch2}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Trend Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">지난해에 비해 검색량이</span>
                  <span className="text-lg font-bold text-danger">-96.33%</span>
                  <span className="text-sm text-muted-foreground">감소했어요.</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    주간
                  </Button>
                  <Button variant="outline" size="sm">
                    3년
                  </Button>
                  <Button variant="outline" size="sm">
                    1년
                  </Button>
                  <Button variant="outline" size="sm">
                    1개월
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-muted/20">
                <p className="text-muted-foreground">검색량 추이 차트</p>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">모바일 92%</div>
                  <div className="h-24 bg-primary/20 rounded"></div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">PC 8%</div>
                  <div className="h-16 bg-muted rounded"></div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">여성 51%</div>
                  <div className="h-20 bg-warning/30 rounded"></div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">남성 49%</div>
                  <div className="h-20 bg-info/30 rounded"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
