import './Spinner.css';

type SpinnerSize  = 'sm' | 'md' | 'lg';
type SpinnerColor = 'blue' | 'green' | 'gold' | 'white';

interface SpinnerProps {
  /** Controls the ring diameter */
  size?: SpinnerSize;
  /** Color of the spinning arc */
  color?: SpinnerColor;
  /** Optional label rendered below the ring */
  label?: string;
  /** Renders the spinner centered over the whole page */
  fullPage?: boolean;
  className?: string;
}

/**
 * CSS-only animated loading spinner.
 *
 * @example
 * <Spinner size="lg" label="Loading fine details…" />
 * <Spinner fullPage label="Processing payment…" />
 */
export function Spinner({
  size = 'md',
  color = 'blue',
  label,
  fullPage = false,
  className = '',
}: SpinnerProps) {
  const classes = [
    'spinner',
    `spinner--${size}`,
    `spinner--${color}`,
    fullPage ? 'spinner--fullpage' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="status" aria-label={label ?? 'Loading'}>
      <div className="spinner__ring" aria-hidden="true" />
      {label && <span className="spinner__label">{label}</span>}
    </div>
  );
}
