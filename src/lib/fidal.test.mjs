import { test } from 'node:test'
import assert from 'node:assert/strict'
import { athleteId, granPrixCategory, parseFidalPage } from './fidal.ts'

// Excerpt with the same structure as the FIDAL page (made-up names).
const page = `<html><body><h2>Società</h2>
<h3>Cadetti Femminile (CF)</h3><table class="societa" width="100%"><thead><th>Cognome</th><th>Nome</th><th>Anno</th></thead><tr><td class="col1"><a href="https://www.fidal.it/atleta/x">Rossi</a></td><td class="col2">Anna</td><td class="col3">2011</td></tr><tr><td class="col1"><a href="#">D&#039;Angelo</a></td><td class="col2">Maria  Chiara</td><td class="col3">2012</td></tr></table><br>
<h3>Seniores 50 Maschile (SM50)</h3><table class="societa"><thead><th>Cognome</th><th>Nome</th><th>Anno</th></thead><tr><td class="col1"><a href="#">Verdi</a></td><td class="col2">Luca</td><td class="col3">1974</td></tr></table>
<h3>Storico</h3><table><tr><td>2014</td><td>x</td><td>y</td></tr></table>
</body></html>`

test('reads categories and athletes from the FIDAL page', () => {
  assert.deepEqual(parseFidalPage(page), [
    { category: 'CF', lastName: 'Rossi', firstName: 'Anna', birthYear: 2011 },
    { category: 'CF', lastName: "D'Angelo", firstName: 'Maria Chiara', birthYear: 2012 },
    { category: 'SM50', lastName: 'Verdi', firstName: 'Luca', birthYear: 1974 },
  ])
})

test('empty or changed page: no athletes', () => {
  assert.deepEqual(parseFidalPage('<html><body>Manutenzione</body></html>'), [])
})

test('Gran Prix category', () => {
  assert.equal(granPrixCategory('SM45', 1978), 'A')
  assert.equal(granPrixCategory('SM50', 1976), 'B')
  assert.equal(granPrixCategory('SM60', 1966), 'B')
  assert.equal(granPrixCategory('SM60', 1965), 'C')
  assert.equal(granPrixCategory('SF45', 1977), 'D')
  assert.equal(granPrixCategory('JM', 2007), 'A')
  assert.equal(granPrixCategory('PM', 2004), 'A')
  assert.equal(granPrixCategory('CM', 2012), null)
  assert.equal(granPrixCategory('EF8', 2018), null)
})

test('document id without birth year and without accents', () => {
  assert.equal(athleteId("D'Angelo", 'Maria Chiara'), 'atleta-d-angelo-maria-chiara')
  assert.equal(athleteId('Pichi Graziani', 'Lorenzo Ken'), 'atleta-pichi-graziani-lorenzo-ken')
  assert.equal(athleteId('Niccolò', 'Zoë'), 'atleta-niccolo-zoe')
})
