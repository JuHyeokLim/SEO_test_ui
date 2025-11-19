import Link from "next/link"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className=" mx-full flex h-20 items-center justify-between px-20 bg-white">
        <Link href="/" className="text-2xl font-bold">
          SEO Solution
        </Link>
        <nav className="flex items-center gap-10">
          <Link href="/" className="text-3x1 text-muted-foreground hover:text-foreground transition-colors">
            키워드 분석
          </Link>
          <Link href="/content-guide" className="text-3x1 text-muted-foreground hover:text-foreground transition-colors">
            콘텐츠 생성
          </Link>
          <Link href="/diagnosis" className="text-3x1 text-muted-foreground hover:text-foreground transition-colors">
            콘텐츠 진단
          </Link>
          {/* LLM 로그 링크 숨김 */}
          {/* <Link href="/llm-logs" className="text-3x1 text-muted-foreground hover:text-foreground transition-colors">
            LLM 로그
          </Link> */}
        </nav>
      </div>
    </header>
  )
}
