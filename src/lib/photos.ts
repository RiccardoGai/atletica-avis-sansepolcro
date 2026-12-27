import type { SanityImage } from './queries'

/** Width divided by height. Sanity writes the size in the image id: image-<hash>-<width>x<height>-<format>. */
export function photoRatio(image: SanityImage): number {
  const size = image.asset?._ref.match(/-(\d+)x(\d+)-/)
  if (!size) return 3 / 2
  const { left = 0, right = 0, top = 0, bottom = 0 } = image.crop ?? {}
  const ratio = (Number(size[1]) * (1 - left - right)) / (Number(size[2]) * (1 - top - bottom))
  return Number.isFinite(ratio) && ratio > 0 ? Number(ratio.toFixed(4)) : 3 / 2
}
