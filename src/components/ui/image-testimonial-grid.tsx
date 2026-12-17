import * as React from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MasonryGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number
  gap?: number
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const MasonryGrid = React.forwardRef<HTMLDivElement, MasonryGridProps>(
  ({ className, columns = 3, gap = 4, children, style, ...props }, ref) => {
    const reduced = useReducedMotion()
    const spacing = gap * 0.25 + 'rem'
    return (
      <div ref={ref} style={{ columnCount: columns, columnGap: spacing, ...style }}
        className={cn('w-full', className)} {...props}>
        {React.Children.map(children, child => (
          <motion.div className="break-inside-avoid" style={{ paddingBottom: spacing }}
            variants={cardVariants} initial={reduced ? false : 'hidden'}
            whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {child}
          </motion.div>
        ))}
      </div>
    )
  }
)
MasonryGrid.displayName = 'MasonryGrid'
export { MasonryGrid }
