import type { CSSProperties } from 'react'

/**
 * Converts a Figma layer frame (x, y, w, h inside a W x H parent) into
 * percentage based absolute positioning, so artwork keeps its exact
 * composition while the parent scales responsively via aspect-ratio.
 */
export function box(x: number, y: number, w: number, h: number, W: number, H: number): CSSProperties {
  return {
    left: `${(x / W) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(w / W) * 100}%`,
    height: `${(h / H) * 100}%`,
  }
}

export function wrap(min: number, max: number, value: number) {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}
