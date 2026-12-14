import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-[44px] px-4 py-2 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-[#FF6B4A] text-white hover:bg-[#E64B2B]',
        secondary: 'bg-[#15B8A6] text-white hover:bg-[#0F9183]',
        outline: 'border border-[#E8E1D9] bg-white text-[#1F1A38] hover:border-[#1F1A38]',
        ghost: 'text-[#474066] hover:bg-[#FFF4E8] hover:text-[#1F1A38]',
        destructive: 'bg-[#DC2626] text-white hover:bg-[#B91C1C]',
      },
      size: {
        default: 'min-h-[44px] px-4 py-2',
        sm: 'min-h-[38px] px-3 text-xs',
        lg: 'min-h-[50px] px-6 text-base',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/** Botão reutilizável alinhado aos tokens do DESIGN.md. */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
