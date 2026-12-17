import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bonusTraguardi, calcolaClassifica, calcolaScheda, classificaCategoria, descriviRiga, puntiKm, puntiRiga} from './granprix.ts'

test('chilometri: fino a ,5 per difetto, da ,6 per eccesso', () => {
  assert.equal(puntiKm(10), 10)
  assert.equal(puntiKm(10.5), 10)
  assert.equal(puntiKm(10.6), 11)
  assert.equal(puntiKm(21.0975), 21)
  assert.equal(puntiKm(42.195), 42)
  assert.equal(puntiKm(0), 0)
  assert.equal(puntiKm(-3), 0)
})

test('punti di una riga', () => {
  assert.equal(puntiRiga({tipo: 'corsa', km: 12.3}), 12)
  assert.equal(puntiRiga({tipo: 'corsa', km: 10.2, amica: true}), 20)
  assert.equal(puntiRiga({tipo: 'garaA'}), 50)
  assert.equal(puntiRiga({tipo: 'garaA', km: 8, amica: true}), 50)
  assert.equal(puntiRiga({tipo: 'triathlonSprint'}), 10)
  assert.equal(puntiRiga({tipo: 'triathlonOlimpico'}), 20)
  assert.equal(puntiRiga({tipo: 'triathlon703'}), 50)
  assert.equal(puntiRiga({tipo: 'ironman'}), 100)
  assert.equal(puntiRiga({tipo: 'ironman'}, {ironman: 120}), 120)
  assert.equal(puntiRiga({tipo: 'sconosciuto'}), 0)
})

test('bonus per numero di gare: a 10 +10, a 20 altri +20, a 30 altri +30…', () => {
  assert.equal(bonusTraguardi(9), 0)
  assert.equal(bonusTraguardi(10), 10)
  assert.equal(bonusTraguardi(25), 30)
  assert.equal(bonusTraguardi(33), 60)
  assert.equal(bonusTraguardi(40), 100)
})

test('scheda: somma, bonus e dettaglio', () => {
  const gare = Array.from({length: 10}, (_, i) => ({_key: `g${i}`, gara: `Gara ${i}`, tipo: 'corsa', km: 10}))
  const s = calcolaScheda(gare)
  assert.equal(s.gare, 10)
  assert.equal(s.bonus, 10)
  assert.equal(s.punti, 110)
  assert.equal(s.dettaglio[0].punti, 10)
})

const rossi = {_id: 'a1', cognome: 'Rossi', nome: 'Mario', categoriaGranPrix: 'A'}
const bianchi = {_id: 'a2', cognome: 'Bianchi', nome: 'Anna', categoriaGranPrix: 'D'}
const verdi = {_id: 'a3', cognome: 'Verdi', nome: 'Luca', categoriaGranPrix: 'C'}

test('classifica: ordine, pari merito, categoria della scheda, schede vuote fuori', () => {
  const schede = [
    {_id: 's1', atleta: rossi, gare: [{tipo: 'corsa', km: 21}]},
    {_id: 's2', atleta: bianchi, gare: [{tipo: 'garaA'}]},
    {_id: 's3', atleta: verdi, categoria: 'B', gare: [{tipo: 'corsa', km: 21.1}]},
    {_id: 's4', atleta: {_id: 'a4', cognome: 'Neri'}, gare: []},
  ]
  const c = calcolaClassifica(schede)
  assert.deepEqual(
    c.map((r) => [r.posizione, r.atleta.cognome, r.punti, r.atleta.categoriaGranPrix]),
    [
      [1, 'Bianchi', 50, 'D'],
      [2, 'Rossi', 21, 'A'],
      [2, 'Verdi', 21, 'B'],
    ],
  )
  assert.deepEqual(
    classificaCategoria(c, 'B').map((r) => [r.posizione, r.atleta.cognome]),
    [[1, 'Verdi']],
  )
})

test('descrizione della riga', () => {
  assert.equal(descriviRiga({tipo: 'corsa', km: 21.1}), '21,1 km')
  assert.equal(descriviRiga({tipo: 'corsa', km: 10, amica: true}), '10 km · gara amica')
  assert.equal(descriviRiga({tipo: 'garaA'}), 'Gara di società')
  assert.equal(descriviRiga({tipo: 'triathlonOlimpico'}), 'Triathlon olimpico')
})
