import { useState, type CSSProperties, type ElementType, type ComponentPropsWithoutRef } from 'react'

type HoverProps<T extends ElementType> = {
  as?: T
  style?: CSSProperties
  hoverStyle?: CSSProperties
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'style'>

/**
 * Reproduces the design runtime's `style-hover`: merges `hoverStyle` over
 * `style` while the pointer is over the element. Polymorphic via `as`.
 */
export default function Hover<T extends ElementType = 'div'>({
  as,
  style,
  hoverStyle,
  ...rest
}: HoverProps<T>) {
  const Tag = (as || 'div') as ElementType
  const [hot, setHot] = useState(false)
  return (
    <Tag
      {...rest}
      style={hot ? { ...style, ...hoverStyle } : style}
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
    />
  )
}
