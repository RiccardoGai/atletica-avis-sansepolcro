import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mergeSeasons, parseMemberList, parseSeasons } from './tessonline.ts'

// Same columns as the tessonline list (made-up people).
const row = (card, lastName, expiry) =>
  `<tr class="r"><td nowrap>${[card, lastName, 'ANNA', 'AREZZO', '01/01/1990', 'SECRETCODE', 'SF', 'N', 'SECRET STREET', '52037', 'SANSEPOLCRO', 'AR', '', '', 'a@example.com', `<font color="red">${expiry}</font>`].join('</td>\n<td>')}</td></tr>`
const page = (season, ...rows) =>
  `<h1>Lista degli Atleti Tesserati della Societ&agrave; AR419 Anno di Gestione&nbsp;${season}</h1><table><tr><td>Tessera</td></tr>${rows.join('')}</table>`

test('reads the list and drops tax code, address and birth date', () => {
  assert.deepEqual(parseMemberList(page(2027, row('AA000001', 'D&#039;ANGELO', '08/01/2027')), 2027), [
    {
      tessera: 'AA000001',
      cognome: "D'ANGELO",
      nome: 'ANNA',
      categoria: 'SF',
      cellulare: null,
      email: 'a@example.com',
      scadenza: '2027-01-08',
      gestione: 2027,
    },
  ])
})

test('30/11/1999 means no expiry date', () => {
  assert.equal(parseMemberList(page(2027, row('AA000001', 'ROSSI', '30/11/1999')), 2027)[0].scadenza, null)
})

test('a new season with no members is valid, any other page is an error', () => {
  assert.deepEqual(parseMemberList(page(2028), 2028), [])
  assert.throws(() => parseMemberList('<form action="login.php"></form>', 2027))
  assert.throws(() => parseMemberList(page(2026), 2027))
})

test('changed columns are an error', () => {
  assert.throws(() => parseMemberList(page(2027, '<tr><td>AA000001</td><td>ROSSI</td></tr>'), 2027))
})

test('the most recent season wins, members who did not renew stay', () => {
  const merged = mergeSeasons([
    parseMemberList(page(2027, row('AA000001', 'ROSSI', '08/01/2028')), 2027),
    parseMemberList(page(2026, row('AA000001', 'ROSSI', '08/01/2027'), row('AA000002', 'VERDI', '09/01/2027')), 2026),
  ])
  assert.deepEqual(
    merged.map((r) => [r.tessera, r.gestione, r.scadenza]),
    [
      ['AA000001', 2027, '2028-01-08'],
      ['AA000002', 2026, '2027-01-09'],
    ],
  )
})

test('reads the seasons from the login page', () => {
  assert.deepEqual(
    parseSeasons('<option selected value=""><option value="2027">2027<option value="2026">2026'),
    [2027, 2026],
  )
})
