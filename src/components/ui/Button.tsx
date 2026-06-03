import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/cn'

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl',
    'font-semibold transition-all duration-200 ease-soft',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
    'focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-50',
  ].join(' '),
  {
    variants: {
      variant: {
        default:
          'bg-brand text-brand-foreground hover:bg-brand/90 shadow-brand-sm hover:shadow-brand-md',
        gradient:
          'bg-gradient-brand text-brand-foreground shadow-brand-md hover:shadow-brand-lg hover:-translate-y-0.5',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline:
          'border border-border bg-transparent text-foreground hover:bg-secondary/50',
        ghost: 'text-foreground hover:bg-secondary/50',
        link: 'text-brand underline-offset-4 hover:underline',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-5 text-base',
        lg: 'h-14 px-8 text-lg',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

type LegacyVariant = 'primary'
type ButtonVariant = VariantProps<typeof buttonVariants>['variant'] | LegacyVariant

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant
  size?: VariantProps<typeof buttonVariants>['size']
  asChild?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  children?: React.ReactNode
}

function normalizeVariant(v?: ButtonVariant): VariantProps<typeof buttonVariants>['variant'] {
  if (v === 'primary') return 'default'
  return v
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'
    const isDisabled = disabled || loading

    return (
      <Comp
        ref={ref as React.Ref<HTMLButtonElement>}
        className={cn(
          buttonVariants({ variant: normalizeVariant(variant), size, className })
        )}
        disabled={asChild ? undefined : isDisabled}
        aria-disabled={asChild ? isDisabled : undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {!loading && leftIcon}
            {children}
            {!loading && rightIcon}
          </>
        )}
      </Comp>
    )
  }
)

Button.displayName = 'Button'

export { buttonVariants }
