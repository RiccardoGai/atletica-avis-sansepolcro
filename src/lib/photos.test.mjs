import { test } from 'node:test'
import assert from 'node:assert/strict'
import { photoRatio } from './photos.ts'

const image = (size, crop) => ({ asset: { _ref: `image-abc-${size}-jpg` }, crop })

test('photo proportions from the Sanity id, with the crop made in the Studio', () => {
  assert.equal(photoRatio(image('2000x1000')), 2)
  assert.equal(photoRatio(image('1500x2000')), 0.75)
  assert.equal(photoRatio(image('2000x1000', { left: 0.25, right: 0.25, top: 0, bottom: 0 })), 1)
  assert.equal(photoRatio({}), 1.5)
})
