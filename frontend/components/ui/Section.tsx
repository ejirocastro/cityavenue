import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  bgColor?: 'default' | 'white' | 'dark';
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, bgColor = 'default', spacing = 'lg', children, ...props }, ref) => {
    const bgColors = {
      default: 'bg-[#EDE8E1]',
      white: 'bg-white',
      dark: 'bg-black text-white',
    };

    const spacings = {
      sm: 'py-12',
      md: 'py-20',
      lg: 'py-32',
      xl: 'py-40',
    };

    return (
      <section
        ref={ref}
        className={cn(
          'relative',
          bgColors[bgColor],
          spacings[spacing],
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section;
