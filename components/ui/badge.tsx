import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all',
  {
    variants: {
      variant: {
        default: 'bg-primary-accent/20 text-primary-accent border border-primary-accent/30',
        secondary: 'bg-secondary-accent/20 text-secondary-accent border border-secondary-accent/30',
        outline: 'border border-white/20 text-text/70',
        glow: 'bg-primary-accent/30 text-primary-accent border border-primary-accent/40 shadow-lg shadow-primary-accent/20',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };