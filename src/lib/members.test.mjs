import { test } from 'node:test'
import assert from 'node:assert/strict'
import { groupFromCategory, initials } from './members.ts'

test('group from the FIDAL category', () => {
  assert.equal(groupFromCategory('SM50'), 'masters')
  assert.equal(groupFromCategory('sf35'), 'masters')
  assert.equal(groupFromCategory('SM'), 'senior')
  assert.equal(groupFromCategory('PF'), 'senior')
  assert.equal(groupFromCategory('JM'), 'senior')
  assert.equal(groupFromCategory('RF'), 'youth')
  assert.equal(groupFromCategory('EM10'), 'youth')
  assert.equal(groupFromCategory('CM'), 'youth')
  assert.equal(groupFromCategory('AF'), 'youth')
  assert.equal(groupFromCategory(''), 'other')
  assert.equal(groupFromCategory(undefined), 'other')
})

test('initials', () => {
  assert.equal(initials('Rossi', 'Mario'), 'RM')
  assert.equal(initials('R.', 'G.'), 'RG')
  assert.equal(initials('', ''), '·')
})
