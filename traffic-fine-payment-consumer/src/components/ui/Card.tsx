import './Card.css';

interface CardProps {
  children: React.ReactNode;
  /** Visual variant of the card */
  variant?: 'default' | 'elevated' | 'glow' | 'success';
  /** Padding size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Adds hover/active effects */
  interactive?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Click handler (use with interactive) */
  onClick?: () => void;
}

/**
 * Glassmorphism card container.
 *
 * @example
 * <Card variant="elevated" size="lg">
 *   <h2>Fine Details</h2>
 * </Card>
 */
export function Card({
  children,
  variant = 'default',
  size = 'md',
  interactive = false,
  className = '',
  onClick,
}: CardProps) {
  const classes = [
    'card',
    variant !== 'default' ? `card--${variant}` : '',
    `card--${size}`,
    interactive ? 'card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={onClick} role={interactive ? 'button' : undefined}>
      {children}
    </div>
  );
}
