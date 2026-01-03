import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FloatingCardProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
  direction?: 'left' | 'right';
  delay?: number;
}

const FloatingCard = ({
  icon,
  title,
  subtitle,
  className,
  direction = 'left',
  delay = 0,
}: FloatingCardProps) => {
  return (
    <div
      className={cn(
        'glass-card-hover px-4 py-3 flex items-center gap-3 max-w-[200px]',
        direction === 'left' ? 'slide-in-left' : 'slide-in-right',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {icon && (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="font-semibold text-foreground text-sm truncate">{title}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default FloatingCard;
