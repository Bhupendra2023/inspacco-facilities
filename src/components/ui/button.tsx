import * as React from 'react'
import { cn } from 'lib/utils'

type ButtonVariant =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'link'
  | 'blank'

type ButtonSize =
  | 'default'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'icon-sm'
  | 'icon-lg'

const baseStyles =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0'

const variantStyles: Record<ButtonVariant, string> = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  destructive: 'bg-destructive text-white hover:bg-destructive/70',
  outline:
    'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  link: 'border-[1px] border-primary',
  blank: '',
}

const sizeStyles: Record<ButtonSize, string> = {
  default: 'h-9 px-4 py-2',
  sm: 'h-8 rounded-md gap-1.5 px-3',
  lg: 'h-10 rounded-md px-6',
  icon: 'size-9',
  'icon-sm': 'size-8',
  'icon-lg': 'size-10',
}

type ButtonProps<T extends React.ElementType = 'button'> = {
  as?: T
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} & Omit<React.ComponentPropsWithoutRef<T>, 'as'>

function Button<T extends React.ElementType = 'button'>({
  as,
  variant = 'default',
  size = 'default',
  className,
  ...props
}: ButtonProps<T>) {
  const Component = as || 'button'

  return (
    <Component
      data-slot="button"
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  )
}

export { Button }
