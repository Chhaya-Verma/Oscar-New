import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
  className?: string;
}

const FeatureCard = ({
  icon,
  title,
  description,
  delay = 0,
  className,
}: FeatureCardProps) => {
  return (
    <div
      className={cn(
        'group glass-card-hover p-6 text-center slide-in-up',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-secondary to-muted flex items-center justify-center group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-500">
        <div className="text-primary group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
