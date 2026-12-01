import assert from 'node:assert'
import { TICKET_MODES, ticketPool, pickFromTicket } from '../src/algorithms/ticketPick.js'
const games = [[1,7,12,23,34,41],[3,9,15,22,30,44],[5,11,18,27,33,40],[2,8,19,25,36,42],[6,13,21,29,38,45]]
const pool = ticketPool(games)
const draws = Array.from({length:200},(_, i)=>({bonus:(i*7)%45+1}))
for (let t=0;t<300;t++) for (const m of TICKET_MODES) {
  const g = pickFromTicket(pool, m, { enabledPatterns:{}, weights:{}, prevWinning:[1,2,3,4,5,6], roundNumber:1200, drawDate:new Date(), frequencyMap:{}, cooccurrenceMatrix:{} }, draws)
  assert.equal(g.length, 6, m.id); assert.equal(new Set(g).size, 6, m.id)
  assert.ok(g.every(n=>n>=1&&n<=45))
  const inT = g.filter(n=>pool.includes(n)).length
  assert.equal(inT, m.take, `${m.id}: 용지 번호 ${inT}개 (기대 ${m.take}) ${g}`)
}
// 1줄 용지(6개)에서도 동작
const one = ticketPool([[4,10,17,26,31,43]])
for (const m of TICKET_MODES) { const g = pickFromTicket(one, m, {enabledPatterns:{}, weights:{}}, draws); assert.equal(g.filter(n=>one.includes(n)).length, m.take) }
console.log('ok: 모든 모드에서 용지 번호 개수·중복 없음 확인', pool.length)
