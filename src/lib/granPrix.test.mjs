import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  categoryStandings,
  computeStandings,
  describeRace,
  kmPoints,
  milestoneBonus,
  outsideSeason,
  racePoints,
  scoreCard,
} from './granPrix.ts'

test('kilometres: up to ,5 rounds down, from ,6 rounds up', () => {
  assert.equal(kmPoints(10), 10)
  assert.equal(kmPoints(10.5), 10)
  assert.equal(kmPoints(10.6), 11)
  assert.equal(kmPoints(21.0975), 21)
  assert.equal(kmPoints(42.195), 42)
  assert.equal(kmPoints(0), 0)
  assert.equal(kmPoints(-3), 0)
})

test('points for one row', () => {
  assert.equal(racePoints({ type: 'corsa', km: 12.3 }), 12)
  assert.equal(racePoints({ type: 'corsa', km: 10.2, friendly: true }), 20)
  assert.equal(racePoints({ type: 'garaA' }), 50)
  assert.equal(racePoints({ type: 'garaA', km: 8, friendly: true }), 50)
  assert.equal(racePoints({ type: 'triathlonSprint' }), 10)
  assert.equal(racePoints({ type: 'triathlonOlimpico' }), 20)
  assert.equal(racePoints({ type: 'triathlon703' }), 50)
  assert.equal(racePoints({ type: 'ironman' }), 100)
  assert.equal(racePoints({ type: 'ironman' }, { ironman: 120 }), 120)
  assert.equal(racePoints({ type: 'sconosciuto' }), 0)
})

test('bonus for number of races: at 10 +10, at 20 another +20, at 30 another +30…', () => {
  assert.equal(milestoneBonus(9), 0)
  assert.equal(milestoneBonus(10), 10)
  assert.equal(milestoneBonus(25), 30)
  assert.equal(milestoneBonus(33), 60)
  assert.equal(milestoneBonus(40), 100)
})

test('card: sum, bonus and details', () => {
  const races = Array.from({ length: 10 }, (_, i) => ({ _key: `g${i}`, race: `Gara ${i}`, type: 'corsa', km: 10 }))
  const c = scoreCard(races)
  assert.equal(c.races, 10)
  assert.equal(c.bonus, 10)
  assert.equal(c.points, 110)
  assert.equal(c.details[0].points, 10)
})

const rossi = { _id: 'a1', lastName: 'Rossi', firstName: 'Mario', gpCategory: 'A' }
const bianchi = { _id: 'a2', lastName: 'Bianchi', firstName: 'Anna', gpCategory: 'D' }
const verdi = { _id: 'a3', lastName: 'Verdi', firstName: 'Luca', gpCategory: 'C' }

test('standings: order, ties, card category, empty cards left out', () => {
  const cards = [
    { _id: 's1', athlete: rossi, races: [{ type: 'corsa', km: 21 }] },
    { _id: 's2', athlete: bianchi, races: [{ type: 'garaA' }] },
    { _id: 's3', athlete: verdi, category: 'B', races: [{ type: 'corsa', km: 21.1 }] },
    { _id: 's4', athlete: { _id: 'a4', lastName: 'Neri' }, races: [] },
  ]
  const s = computeStandings(cards)
  assert.deepEqual(
    s.map((r) => [r.position, r.athlete.lastName, r.points, r.athlete.gpCategory]),
    [
      [1, 'Bianchi', 50, 'D'],
      [2, 'Rossi', 21, 'A'],
      [2, 'Verdi', 21, 'B'],
    ],
  )
  assert.deepEqual(
    categoryStandings(s, 'B').map((r) => [r.position, r.athlete.lastName]),
    [[1, 'Verdi']],
  )
})

test('row description', () => {
  assert.equal(describeRace({ type: 'corsa', km: 21.1 }), '21,1 km')
  assert.equal(describeRace({ type: 'corsa', km: 10, friendly: true }), '10 km · gara amica')
  assert.equal(describeRace({ type: 'garaA' }), 'Gara di società')
  assert.equal(describeRace({ type: 'triathlonOlimpico' }), 'Triathlon olimpico')
})

test('season dates: first and last day are valid, missing dates are not checked', () => {
  const season = { start: '2027-01-01', end: '2027-11-30' }
  assert.equal(outsideSeason('2027-01-01', season), false)
  assert.equal(outsideSeason('2027-11-30', season), false)
  assert.equal(outsideSeason('2026-12-31', season), true)
  assert.equal(outsideSeason('2027-12-01', season), true)
  assert.equal(outsideSeason(undefined, season), false)
  assert.equal(outsideSeason('2030-01-01', {}), false)
})
