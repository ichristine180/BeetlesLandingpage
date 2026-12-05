import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { motion } from 'motion/react'
import { box } from '../lib/layout'
import { useParallax } from '../lib/motion'

export type TileLayer =
  | { kind: 'art'; src: string; frame: [number, number, number, number]; className?: string }
  | { kind: 'phone'; src: string; frame: [number, number, number, number]; depth: number; alt: string }

/**
 * A rounded colour tile holding layered Figma artwork (glows, shadows and
 * phone mockups). Every layer keeps its Figma frame as a percentage of the
 * tile, and phones drift at their own depth while the page scrolls.
 */
export function PhoneTile({
  width,
  height,
  tone,
  layers,
  className = '',
}: {
  width: number
  height: number
  tone: 'butter' | 'stone' | 'honey'
  layers: TileLayer[]
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} className={`tile tile-${tone} ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {layers.map((layer, index) => {
        const [x, y, w, h] = layer.frame
        const style = box(x, y, w, h, width, height)
        if (layer.kind === 'art') {
          return <img key={index} className={`tile-art ${layer.className ?? ''}`} src={layer.src} alt="" style={style} />
        }
        return <TilePhone key={index} target={ref} src={layer.src} alt={layer.alt} depth={layer.depth} style={style} />
      })}
    </div>
  )
}

function TilePhone({
  target,
  src,
  alt,
  depth,
  style,
}: {
  target: RefObject<HTMLDivElement | null>
  src: string
  alt: string
  depth: number
  style: CSSProperties
}) {
  const y = useParallax(target, depth)
  return (
    <motion.div className="tile-phone" style={{ ...style, y }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" width={900} height={1834} />
    </motion.div>
  )
}

export function Caption({ pill, title, body }: { pill?: ReactNode; title: string; body: string }) {
  return (
    <div className="caption">
      {pill}
      <h3 className="caption__title">{title}</h3>
      <p className="caption__body">{body}</p>
    </div>
  )
}
