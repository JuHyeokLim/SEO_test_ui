import Link from "next/link"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          SEO Solution
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            키워드 분석
          </Link>
          <Link href="/content-guide" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            콘텐츠 생성
          </Link>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            대시보드
          </Link>
        </nav>
      </div>
    </header>
  )
}
