# SEO_test_ui

SEO 콘텐츠 진단 및 키워드 분석 프론트엔드

## 기능

- 실시간 인기 검색어 분석
- 콘텐츠 진단 (더미 모드)
- 키워드 분석
- 콘텐츠 생성 가이드

## 더미 모드

현재 더미 모드가 활성화되어 있어 실제 API 없이도 UI/UX를 확인할 수 있습니다.

더미 모드를 비활성화하려면:
- `app/page.tsx`와 `app/diagnosis/page.tsx`에서 `USE_DUMMY` 변수를 `false`로 변경

## 기술 스택

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Shadcn UI

## 설치 및 실행

```bash
npm install
npm run dev
```

## 배포

Vercel을 통해 배포됩니다.
