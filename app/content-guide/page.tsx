import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const contentData = [
  {
    rank: 1,
    title: "[MLS] 29R LAFC vs 솔트레이크 2호 하이라이트",
    subtitle: "구독플레이 스포츠",
    views: "100만",
    keywords: "00만",
    text: "00자",
    images: "00개",
    status: "정보",
    statusVariant: "default" as const,
    date: "2025.09.23",
  },
  {
    rank: 2,
    title: "[MLS] 29R LAFC vs 솔트레이크 스윙칭 주요장면",
    subtitle: "구독플레이 스포츠",
    views: "75만",
    keywords: "00만",
    text: "00자",
    images: "00개",
    status: "유튜브",
    statusVariant: "default" as const,
    date: "2025.09.20",
  },
  {
    rank: 3,
    title: "3경기 12골 폭격 '황희찬' 솔트레이크전 바이라운드",
    subtitle: "스포츠타고",
    views: "10만",
    keywords: "00만",
    text: "00자",
    images: "00개",
    status: "후기",
    statusVariant: "secondary" as const,
    date: "2025.09.11",
  },
]

export default function ContentGuidePage({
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
          <Button variant="default" className="rounded-md">
            인기 콘텐츠
          </Button>
          <Link href={`/related-keywords?keyword=${encodeURIComponent(keyword)}`}>
            <Button variant="ghost" className="rounded-md">
              연관 키워드
            </Button>
          </Link>
        </div>

        {/* AI Guide Section */}
        <Card className="mb-6 bg-accent/50 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="font-bold mb-2">이 키워드로</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    • <span className="text-primary font-medium">[ 000 ]</span>이라는 키워드가{" "}
                    <span className="text-primary font-medium">[ N ]</span>번 언급되었어요.
                  </p>
                  <p>
                    • 콘텐츠 연관 키워드로 <span className="text-primary font-medium">[ 000, 000, 000 ]</span> 이 같이
                    언급되었어요.
                  </p>
                  <p>
                    • 콘텐츠에 평균 텍스트는 <span className="text-primary font-medium">000</span>자, 이미지는{" "}
                    <span className="text-primary font-medium">000</span>개 업로드 되었어요.
                  </p>
                </div>
              </div>
              <Button className="rounded-full">AI 분석하기</Button>
            </div>
          </CardContent>
        </Card>

        {/* Content Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
            <div className="flex items-center gap-4">
              <span className="font-medium">이 키워드로</span>
              <Button variant="ghost" size="sm" className="text-primary">
                유튜브 <span className="ml-1">▼</span>
              </Button>
              <span className="text-sm text-muted-foreground">에서 상위 노출되는 콘텐츠 공통점</span>
            </div>
            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">조회수 전체</SelectItem>
                  <SelectItem value="high">높은순</SelectItem>
                  <SelectItem value="low">낮은순</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-platform">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-platform">전체 플랫폼</SelectItem>
                  <SelectItem value="youtube">유튜브</SelectItem>
                  <SelectItem value="blog">블로그</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-16 text-center">제목</TableHead>
                <TableHead>조회수</TableHead>
                <TableHead className="text-center">키워드 언급</TableHead>
                <TableHead className="text-center">텍스트</TableHead>
                <TableHead className="text-center">이미지</TableHead>
                <TableHead className="text-center">유형</TableHead>
                <TableHead className="text-center">플랫폼</TableHead>
                <TableHead className="text-center">발행일</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contentData.map((item) => (
                <TableRow key={item.rank} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="text-center font-medium">{item.rank}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium mb-1">{item.title}</div>
                      <div className="text-sm text-muted-foreground">{item.subtitle}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{item.views}</TableCell>
                  <TableCell className="text-center text-primary">{item.keywords}</TableCell>
                  <TableCell className="text-center text-primary">{item.text}</TableCell>
                  <TableCell className="text-center text-primary">{item.images}</TableCell>
                  <TableCell className="text-center">{item.status}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={item.statusVariant} className="rounded-full">
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center text-sm">{item.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="p-4 border-t border-border flex items-center justify-center gap-2">
            <Button variant="ghost" size="sm">
              «
            </Button>
            <Button variant="ghost" size="sm">
              ‹
            </Button>
            <Button variant="default" size="sm">
              1
            </Button>
            <Button variant="ghost" size="sm">
              2
            </Button>
            <Button variant="ghost" size="sm">
              3
            </Button>
            <Button variant="ghost" size="sm">
              4
            </Button>
            <Button variant="ghost" size="sm">
              5
            </Button>
            <Button variant="ghost" size="sm">
              ›
            </Button>
            <Button variant="ghost" size="sm">
              »
            </Button>
            <span className="text-sm text-muted-foreground ml-2">(10개씩 노출)</span>
          </div>
        </div>
      </main>
    </div>
  )
}
