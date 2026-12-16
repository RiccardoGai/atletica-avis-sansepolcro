import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bonusTraguardi, calcolaClassifica, classificaCategoria, puntiGara, puntiKm} from './granprix.ts'

test('chilometri: fino a ,5 per difetto, da ,6 per eccesso', () => {
  assert.equal(puntiKm(10), 10)
  assert.equal(puntiKm(10.5), 10)
  assert.equal(puntiKm(10.6), 11)
  assert.equal(puntiKm(21.0975), 21)
  assert.equal(puntiKm(42.195), 42)
  assert.equal(puntiKm(0), 0)
  assert.equal(puntiKm(-3), 0)
})

test('triathlon: valori della stagione o quelli di base', () => {
  assert.equal(puntiGara({_id: 'g', disciplina: 'triathlonSprint'}), 10)
  assert.equal(puntiGara({_id: 'g', disciplina: 'triathlonOlimpico'}), 20)
  assert.equal(puntiGara({_id: 'g', disciplina: 'triathlon703'}), 50)
  assert.equal(puntiGara({_id: 'g', disciplina: 'ironman'}), 100)
  assert.equal(puntiGara({_id: 'g', disciplina: 'ironman'}, {ironman: 120}), 120)
})

test('bonus per numero di gare: ogni traguardo raggiunto', () => {
  assert.equal(bonusTraguardi(9), 0)
  assert.equal(bonusTraguardi(10), 10)
  assert.equal(bonusTraguardi(25), 30)
  assert.equal(bonusTraguardi(31), 60)
  assert.equal(bonusTraguardi(40), 100)
})

test('gara amica: punti raddoppiati, bonus gara di società no', () => {
  assert.equal(puntiGara({_id: 'g', disciplina: 'corsa', km: 10.2, garaAmica: true}), 20)
  assert.equal(puntiGara({_id: 'g', disciplina: 'triathlonSprint', garaAmica: true}), 20)
})

const rossi = {_id: 'a1', cognome: 'Rossi', nome: 'Mario', categoriaGranPrix: 'A'}
const bianchi = {_id: 'a2', cognome: 'Bianchi', nome: 'Anna', categoriaGranPrix: 'D'}
const verdi = {_id: 'a3', cognome: 'Verdi', nome: 'Luca', categoriaGranPrix: 'A'}

test('classifica: somma, bonus gara di società, organizzatori, pari merito', () => {
  const gare = [
    {_id: 'g1', disciplina: 'corsa', km: 10.6, partecipanti: [{ruolo: 'atleta', atleta: rossi}, {ruolo: 'atleta', atleta: bianchi}]},
    {
      _id: 'g2',
      disciplina: 'corsa',
      km: 9.5,
      garaDiSocieta: true,
      partecipanti: [{ruolo: 'atleta', atleta: bianchi}, {ruolo: 'organizzatore', atleta: verdi}],
    },
    {_id: 'g3', disciplina: 'triathlonOlimpico', partecipanti: [{ruolo: 'atleta', atleta: rossi}, {ruolo: 'atleta', atleta: rossi}]},
  ]
  const c = calcolaClassifica(gare)
  assert.deepEqual(
    c.map((r) => [r.posizione, r.atleta.cognome, r.punti, r.gare]),
    [
      [1, 'Bianchi', 11 + 9 + 50, 2],
      [2, 'Verdi', 50, 0],
      [3, 'Rossi', 11 + 20, 2],
    ],
  )
})

test('pari punti: stessa posizione', () => {
  const gare = [{_id: 'g', disciplina: 'corsa', km: 10, partecipanti: [{atleta: rossi}, {atleta: verdi}, {atleta: bianchi}]}]
  assert.deepEqual(
    calcolaClassifica(gare).map((r) => r.posizione),
    [1, 1, 1],
  )
})

test('classifica di categoria ricalcola le posizioni', () => {
  const gare = [
    {_id: 'g1', disciplina: 'corsa', km: 21, partecipanti: [{atleta: bianchi}]},
    {_id: 'g2', disciplina: 'corsa', km: 10, partecipanti: [{atleta: rossi}]},
    {_id: 'g3', disciplina: 'corsa', km: 5, partecipanti: [{atleta: verdi}]},
  ]
  const a = classificaCategoria(calcolaClassifica(gare), 'A')
  assert.deepEqual(
    a.map((r) => [r.posizione, r.atleta.cognome]),
    [
      [1, 'Rossi'],
      [2, 'Verdi'],
    ],
  )
})
