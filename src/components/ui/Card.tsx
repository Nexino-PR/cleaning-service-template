import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const cardVariants = cva(
  'rounded-2xl p-6 transition-all duration-200 ease-soft',
  {
    variants: {
      variant: {
        default:
          'bg-card text-card-foreground border border-border/60 shadow-glass',
        glass:
          'bg-card/70 text-card-foreground backdrop-blur-xl border border-border-glass/60 shadow-glass',
        elevated:
          'bg-card text-card-foreground shadow-brand-md hover:shadow-brand-lg',
        outline:
          'bg-transparent text-foreground border border-border',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  title?: string
  description?: string
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, title, description, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, className }))}
        {...props}
      >
        {title && (
          <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-muted-foreground mb-4">{description}</p>
        )}
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export { cardVariants }
