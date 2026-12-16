import {test} from 'node:test'
import assert from 'node:assert/strict'
import {categoriaGranPrix, idAtleta, leggiPaginaFidal} from './fidal.ts'

// Estratto con la stessa struttura della pagina FIDAL (nomi inventati).
const pagina = `<html><body><h2>Società</h2>
<h3>Cadetti Femminile (CF)</h3><table class="societa" width="100%"><thead><th>Cognome</th><th>Nome</th><th>Anno</th></thead><tr><td class="col1"><a href="https://www.fidal.it/atleta/x">Rossi</a></td><td class="col2">Anna</td><td class="col3">2011</td></tr><tr><td class="col1"><a href="#">D&#039;Angelo</a></td><td class="col2">Maria  Chiara</td><td class="col3">2012</td></tr></table><br>
<h3>Seniores 50 Maschile (SM50)</h3><table class="societa"><thead><th>Cognome</th><th>Nome</th><th>Anno</th></thead><tr><td class="col1"><a href="#">Verdi</a></td><td class="col2">Luca</td><td class="col3">1974</td></tr></table>
<h3>Storico</h3><table><tr><td>2014</td><td>x</td><td>y</td></tr></table>
</body></html>`

test('legge categorie e atleti dalla pagina FIDAL', () => {
  assert.deepEqual(leggiPaginaFidal(pagina), [
    {categoria: 'CF', cognome: 'Rossi', nome: 'Anna', anno: 2011},
    {categoria: 'CF', cognome: "D'Angelo", nome: 'Maria Chiara', anno: 2012},
    {categoria: 'SM50', cognome: 'Verdi', nome: 'Luca', anno: 1974},
  ])
})

test('pagina vuota o cambiata: nessun atleta', () => {
  assert.deepEqual(leggiPaginaFidal('<html><body>Manutenzione</body></html>'), [])
})

test('categoria del Gran Prix', () => {
  assert.equal(categoriaGranPrix('SM45', 1978), 'A')
  assert.equal(categoriaGranPrix('SM50', 1976), 'B')
  assert.equal(categoriaGranPrix('SM60', 1966), 'B')
  assert.equal(categoriaGranPrix('SM60', 1965), 'C')
  assert.equal(categoriaGranPrix('SF45', 1977), 'D')
  assert.equal(categoriaGranPrix('JM', 2007), 'A')
  assert.equal(categoriaGranPrix('PM', 2004), 'A')
  assert.equal(categoriaGranPrix('CM', 2012), null)
  assert.equal(categoriaGranPrix('EF8', 2018), null)
})

test('codice del documento senza anno e senza accenti', () => {
  assert.equal(idAtleta("D'Angelo", 'Maria Chiara'), 'atleta-d-angelo-maria-chiara')
  assert.equal(idAtleta('Pichi Graziani', 'Lorenzo Ken'), 'atleta-pichi-graziani-lorenzo-ken')
  assert.equal(idAtleta('Niccolò', 'Zoë'), 'atleta-niccolo-zoe')
})
