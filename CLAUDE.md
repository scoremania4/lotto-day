# 로또 당첨되는 날 — Claude Code 규칙

> OCEAN MAP HQ(`~/Oceanmap hq/oceanmap-hq/CLAUDE.md`)의 회사 헌법이 이 파일보다 우선한다. 보고·질문은 한국어. 작업 후 HQ `projects/lotto.status.md` 갱신.

## 한 줄
로또 6/45 패턴표·이월수·QR 당첨 확인·명당. Google Play 출시, iOS 제출 준비. 원격: scoremania4/lotto-day

## 스택
- Vite 웹앱 + Capacitor (iOS·Android), AdMob, Jua/Pretendard
- 자동 수집: `npm run sync` (`scripts/sync-draws.mjs`), GitHub Actions(토요일 밤)
- 스토어 문구·이미지: `app-store/`

## 명령
```bash
npm run dev          # 웹 미리보기
npm run build && npx cap sync   # 네이티브 반영
```

## 🚫 절대 규칙
1. **사행성 문구 금지**: "당첨 보장", "적중률", "예측". "비공식 · 당첨 비보장 · 19세 이상" 안내 유지
2. `.env`, AdMob 계정 정보, 서명 키 커밋 금지
3. 광고 ID 변경·스토어 제출은 대표님 승인 후
