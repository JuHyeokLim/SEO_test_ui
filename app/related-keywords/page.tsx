import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const keywordData = [
  {
    rank: 1,
    keyword: "손흥민",
    monthlySearch: "00회",
    competition: "330개",
    duration: "140일",
    saturation: "20.6%",
    difficulty: "매우 높음",
    difficultyColor: "text-danger" as const,
  },
  {
    rank: 2,
    keyword: "아스날",
    monthlySearch: "00회",
    competition: "440개",
    duration: "100일",
    saturation: "10.3%",
    difficulty: "높음",
    difficultyColor: "text-warning" as const,
  },
  {
    rank: 3,
    keyword: "솔트레이크",
    monthlySearch: "00회",
    competition: "110개",
    duration: "40일",
    saturation: "10%",
    difficulty: "높음",
    difficultyColor: "text-warning" as const,
  },
]

export default function RelatedKeywordsPage({
  searchParams,
}: {
  searchParams: { keyword?: string }
}) {
  const keyword = searchParams.keyword || "엘에이 fc 대 솔트레이크"

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="bg-card rounded-lg border border-border p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">SEO/GEO Solution</h1>
            <SearchBar placeholder="내 키워드를 분석해보세요" className="max-w-md" />
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">{keyword}</h2>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>종합분석</span>
              <span>|</span>
              <span>인기 콘텐츠</span>
              <span>|</span>
              <span>연관 키워드</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 bg-muted p-1 rounded-lg w-fit mb-6">
          <Link href={`/analysis/${encodeURIComponent(keyword)}`}>
            <Button variant="ghost" className="rounded-md">
              종합 분석
            </Button>
          </Link>
          <Link href={`/content-guide?keyword=${encodeURIComponent(keyword)}`}>
            <Button variant="ghost" className="rounded-md">
              인기 콘텐츠
            </Button>
          </Link>
          <Button variant="default" className="rounded-md">
            연관 키워드
          </Button>
        </div>

        {/* Tips Section */}
        <Card className="mb-6 bg-accent/50 border-primary/20">
          <CardContent className="p-6">
            <h3 className="font-bold mb-3">요약</h3>
            <div className="space-y-2 text-sm">
              <p>
                • <span className="text-primary font-medium">#키워드1 #키워드2 #키워드3</span> 키워드를 활용하면
                상위노출 될 확률이 높아요!
              </p>
              <p>
                • 평균적인 1상위노출 기간은 <span className="text-primary font-medium">000</span>일이에요.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">주요 키워드를 활용한 인기 콘텐츠를 확인해 보세요.</p>
              <Button className="rounded-full">인기 콘텐츠 확인하기</Button>
            </div>
          </CardContent>
        </Card>

        {/* Keywords Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-16 text-center">순위</TableHead>
                <TableHead>키워드</TableHead>
                <TableHead className="text-center">월 검색량</TableHead>
                <TableHead className="text-center">월 발행량</TableHead>
                <TableHead className="text-center">상위 노출 유지 기간</TableHead>
                <TableHead className="text-center">블로그 포화도</TableHead>
                <TableHead className="text-center">난이도</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keywordData.map((item) => (
                <TableRow key={item.rank} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="text-center font-medium">{item.rank}</TableCell>
                  <TableCell className="font-medium">{item.keyword}</TableCell>
                  <TableCell className="text-center">{item.monthlySearch}</TableCell>
                  <TableCell className="text-center">{item.competition}</TableCell>
                  <TableCell className="text-center">{item.duration}</TableCell>
                  <TableCell className="text-center">{item.saturation}</TableCell>
                  <TableCell className="text-center">
                    <span className={`font-medium ${item.difficultyColor}`}>{item.difficulty}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="p-6 text-center border-t border-border">
            <p className="text-sm text-muted-foreground">~~ ( 상위 20개 노출) ~~</p>
          </div>

          <div className="p-4 border-t border-border">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="text-center font-medium">20</TableCell>
                  <TableCell className="font-medium">000</TableCell>
                  <TableCell className="text-center">00회</TableCell>
                  <TableCell className="text-center">00개</TableCell>
                  <TableCell className="text-center">00일</TableCell>
                  <TableCell className="text-center">00%</TableCell>
                  <TableCell className="text-center">
                    <span className="font-medium text-muted-foreground">낮음</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
    </div>
  )
}
