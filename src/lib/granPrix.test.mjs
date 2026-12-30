import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  categoryStandings,
  completeParams,
  computeStandings,
  describeRace,
  isTriathlon,
  kmPoints,
  milestoneBonus,
  outsideSeason,
  racePoints,
  scoreCard,
} from './granPrix.ts'

const triathlon = { sprint: 10, olympic: 20, half: 50, ironman: 100 }
const values = { clubRacePoints: 50, friendlyRaceMultiplier: 2, bonusEvery: 10, bonusStep: 10 }
const params = { ...values, triathlon }
const runningOnly = { ...values, triathlon: null }

test('point values: all of them or nothing', () => {
  assert.deepEqual(completeParams({ ...values, triathlonCounts: true, triathlon }), params)
  assert.equal(completeParams({ ...values, triathlonCounts: true, triathlon: { ...triathlon, ironman: null } }), null)
  assert.equal(completeParams({ ...values, triathlonCounts: false, bonusStep: null }), null)
  assert.equal(completeParams({ ...values, triathlon }), null)
  assert.equal(completeParams({}), null)
  assert.equal(completeParams(null), null)
})

test('running-only season: triathlon values are not needed and give no points', () => {
  assert.deepEqual(completeParams({ ...values, triathlonCounts: false, triathlon }), runningOnly)
  assert.deepEqual(completeParams({ ...values, triathlonCounts: false }), runningOnly)
  assert.equal(racePoints({ type: 'ironman' }, runningOnly), 0)
  assert.equal(racePoints({ type: 'corsa', km: 10 }, runningOnly), 10)
  assert.equal(racePoints({ type: 'garaA' }, runningOnly), 50)
  assert.deepEqual(['corsa', 'garaA', 'ironman', undefined].map(isTriathlon), [false, false, true, false])
})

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
  assert.equal(racePoints({ type: 'corsa', km: 12.3 }, params), 12)
  assert.equal(racePoints({ type: 'corsa', km: 10.2, friendly: true }, params), 20)
  assert.equal(racePoints({ type: 'garaA' }, params), 50)
  assert.equal(racePoints({ type: 'garaA', km: 8, friendly: true }, params), 50)
  assert.equal(racePoints({ type: 'triathlonSprint' }, params), 10)
  assert.equal(racePoints({ type: 'triathlonOlimpico' }, params), 20)
  assert.equal(racePoints({ type: 'triathlon703' }, params), 50)
  assert.equal(racePoints({ type: 'ironman' }, params), 100)
  assert.equal(racePoints({ type: 'ironman' }, { ...params, triathlon: { ...triathlon, ironman: 120 } }), 120)
  assert.equal(racePoints({ type: 'sconosciuto' }, params), 0)
})

test('bonus for number of races: at 10 +10, at 20 another +20, at 30 another +30…', () => {
  assert.equal(milestoneBonus(9, params), 0)
  assert.equal(milestoneBonus(10, params), 10)
  assert.equal(milestoneBonus(25, params), 30)
  assert.equal(milestoneBonus(33, params), 60)
  assert.equal(milestoneBonus(40, params), 100)
})

test('card: sum, bonus and details', () => {
  const races = Array.from({ length: 10 }, (_, i) => ({ _key: `g${i}`, race: `Gara ${i}`, type: 'corsa', km: 10 }))
  const c = scoreCard(races, params)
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
  const s = computeStandings(cards, params)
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
