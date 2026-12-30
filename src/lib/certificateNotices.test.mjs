import { test } from 'node:test'
import assert from 'node:assert/strict'
import { failureEmail, noticeEmail } from './certificateEmail.ts'
import { pendingNotices, todayInItaly } from './certificateNotices.ts'

const today = '2026-12-30'
const member = (tessera, scadenza) => ({ tessera, cognome: 'ROSSI', nome: tessera, categoria: 'SM', scadenza })
const types = (rows, sent = [], day = today) => pendingNotices(rows, sent, day).map((n) => `${n.tessera} ${n.tipo}`)

test('reports from 30 days before, valid on the expiry day, expired the day after', () => {
  const rows = [
    member('A', '2027-01-30'),
    member('B', '2027-01-29'),
    member('C', '2026-12-30'),
    member('D', '2026-12-29'),
    member('E', null),
  ]
  assert.deepEqual(types(rows), ['D scaduto', 'C in_scadenza', 'B in_scadenza'])
})

test('the same certificate is reported once when expiring and once when expired', () => {
  const rows = [member('A', '2027-01-08')]
  const sent = [{ tessera: 'A', scadenza: '2027-01-08', tipo: 'in_scadenza' }]
  assert.deepEqual(types(rows, sent), [])
  assert.deepEqual(types(rows, sent, '2027-01-09'), ['A scaduto'])
  assert.deepEqual(types(rows, [...sent, { ...sent[0], tipo: 'scaduto' }], '2027-01-10'), [])
})

test('a renewed certificate starts again', () => {
  const sent = [{ tessera: 'A', scadenza: '2027-01-08', tipo: 'in_scadenza' }]
  assert.deepEqual(types([member('A', '2028-01-08')], sent), [])
  assert.deepEqual(types([member('A', '2028-01-08')], sent, '2027-12-20'), ['A in_scadenza'])
})

test('the email lists expiring, expired and undated certificates', () => {
  const rows = [member('A', '2027-01-08'), member('B', '2026-12-20'), member('C', null)]
  const { subject, text, html } = noticeEmail(pendingNotices(rows, [], today), rows)
  assert.equal(subject, 'Certificati medici: 1 in scadenza, 1 scaduti')
  assert.match(text, /ROSSI A \(SM\): 08\/01\/2027, tra 9 giorni/)
  assert.match(text, /ROSSI B \(SM\): 20\/12\/2026/)
  assert.match(html, /ROSSI A[\s\S]*08\/01\/2027[\s\S]*tra 9 giorni/)
  assert.match(text, /DA CONTROLLARE \(1\)\n- ROSSI C/)
})

test('the day changes at midnight in Italy', () => {
  assert.equal(todayInItaly(new Date('2026-12-30T23:30:00Z')), '2026-12-31')
})

test('text from outside is escaped in the HTML', () => {
  assert.match(failureEmail('<b>x</b>').html, /&lt;b&gt;x&lt;\/b&gt;/)
})
