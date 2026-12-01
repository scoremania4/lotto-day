/* ============================================================
   내 용지로 추천: 자동으로 산 용지의 번호를 바탕으로 한 줄 만들기
   - take 개는 용지 번호에서, 나머지는 용지에 없는 번호에서 고른다
   - 등수는 로또 규칙(맞힌 개수)을 안내하는 이름일 뿐, 당첨을 뜻하지 않는다
   ============================================================ */
import { generateRecommendation } from './patterns.js'

export const TICKET_MODES = [
  { id: 'r5', take: 3, rank: '5등', title: '용지에서 3개', desc: '나머지 3개는 용지에 없는 번호' },
  { id: 'r4', take: 4, rank: '4등', title: '용지에서 4개', desc: '나머지 2개는 용지에 없는 번호' },
  { id: 'r3', take: 5, rank: '3등', title: '용지에서 5개', desc: '나머지 1개는 용지에 없는 번호' },
  { id: 'r2', take: 5, rank: '2등', title: '용지에서 5개 + 보너스', desc: '나머지 1개는 보너스 번호로 자주 나온 번호에서' },
  { id: 'r1', take: 6, rank: '1등', title: '용지에서 6개', desc: '여섯 개 모두 용지 번호에서' },
  { id: 'none', take: 0, rank: null, title: '용지에 없는 번호로만', desc: '용지 번호를 모두 빼고 여섯 개' },
]

// 용지 여러 줄 → 겹치지 않는 번호 목록
export const ticketPool = (games) => [...new Set(games.flat())].sort((a, b) => a - b)

// opts: generateRecommendation 공통 인자(가중치·지난 회차 등), draws: 전 회차 (보너스 빈도용)
export function pickFromTicket(pool, mode, opts, draws = []) {
  const outside = Array.from({ length: 45 }, (_, i) => i + 1).filter(n => !pool.includes(n))
  const base = { ...opts, selected: [] }

  if (mode.take === 6) return generateRecommendation({ ...base, allowed: pool, count: 6 })
  if (mode.take === 0) return generateRecommendation({ ...base, allowed: outside, count: 6 })

  // 1단계: 용지 번호에서 take 개 (균형 검사는 여섯 개가 다 찼을 때 의미가 있어 여기선 끔)
  const fromTicket = generateRecommendation({
    ...base, allowed: pool, count: mode.take,
    enabledPatterns: { ...opts.enabledPatterns, balance: false },
  })

  if (mode.id === 'r2') {
    // 2단계(2등): 용지에 없는 번호 중 역대 보너스로 자주 나온 상위 5개에서 하나
    const cnt = Array(46).fill(0)
    draws.forEach(d => { cnt[d.bonus]++ })
    const top = outside.sort((a, b) => cnt[b] - cnt[a]).slice(0, 5)
    const extra = top[Math.floor(Math.random() * top.length)]
    return [...fromTicket, extra].sort((a, b) => a - b)
  }

  // 2단계: 나머지는 용지에 없는 번호에서
  return generateRecommendation({ ...base, selected: fromTicket, allowed: outside, count: 6 })
}
