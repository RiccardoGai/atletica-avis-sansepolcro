import {test} from 'node:test'
import assert from 'node:assert/strict'
import {gruppoDaCategoria, sigla} from './tesserati.ts'

test('gruppo dalla categoria FIDAL', () => {
  assert.equal(gruppoDaCategoria('SM50'), 'master')
  assert.equal(gruppoDaCategoria('sf35'), 'master')
  assert.equal(gruppoDaCategoria('SM'), 'assoluti')
  assert.equal(gruppoDaCategoria('PF'), 'assoluti')
  assert.equal(gruppoDaCategoria('JM'), 'assoluti')
  assert.equal(gruppoDaCategoria('RF'), 'giovanili')
  assert.equal(gruppoDaCategoria('EM10'), 'giovanili')
  assert.equal(gruppoDaCategoria('CM'), 'giovanili')
  assert.equal(gruppoDaCategoria('AF'), 'giovanili')
  assert.equal(gruppoDaCategoria(''), 'altro')
  assert.equal(gruppoDaCategoria(undefined), 'altro')
})

test('sigla con le iniziali', () => {
  assert.equal(sigla('Rossi', 'Mario'), 'RM')
  assert.equal(sigla('R.', 'G.'), 'RG')
  assert.equal(sigla('', ''), '·')
})
