import './Badge.css';

type BadgeVariant = 'default' | 'info' | 'success' | 'warning' | 'danger' | 'gold';
type BadgeSize    = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  /** Color scheme */
  variant?: BadgeVariant;
  /** Size preset */
  size?: BadgeSize;
  /** Renders a colored dot before the label */
  withDot?: boolean;
  className?: string;
}

/**
 * Status/category badge pill.
 *
 * @example
 * <Badge variant="warning" withDot>Speeding</Badge>
 * <Badge variant="success">Paid</Badge>
 */
export function Badge({
  children,
  variant = 'default',
  size = 'md',
  withDot = false,
  className = '',
}: BadgeProps) {
  const classes = [
    'badge',
    `badge--${variant}`,
    size !== 'md' ? `badge--${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {withDot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
