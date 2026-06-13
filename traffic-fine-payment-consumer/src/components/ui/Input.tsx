import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label shown above the input */
  label: string;
  /** Marks the input as required with a visual indicator */
  required?: boolean;
  /** Validation error message; also sets the error visual state */
  error?: string;
  /** Subtle hint text shown below the input (hidden when error is present) */
  helperText?: string;
  /** JSX element rendered on the left inside the input */
  leftIcon?: React.ReactNode;
  /** JSX element rendered on the right inside the input */
  rightIcon?: React.ReactNode;
}

/**
 * Labeled form input with error/helper text and optional icon slots.
 *
 * @example
 * <Input
 *   id="fine-ref"
 *   label="Fine Reference Number"
 *   placeholder="e.g. TF-2024-001234"
 *   error={errors.ref}
 *   required
 * />
 */
export function Input({
  label,
  required,
  error,
  helperText,
  leftIcon,
  rightIcon,
  id,
  className = '',
  ...rest
}: InputProps) {
  const groupClass = ['input-group', error ? 'input-group--error' : '']
    .filter(Boolean)
    .join(' ');

  const fieldClass = [
    'input-group__field',
    leftIcon  ? 'input-group__field--with-left-icon'  : '',
    rightIcon ? 'input-group__field--with-right-icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={groupClass}>
      <label htmlFor={id} className="input-group__label">
        {label}
        {required && (
          <span className="input-group__required" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="input-group__wrapper">
        {leftIcon && (
          <span className="input-group__icon input-group__icon--left" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        <input
          id={id}
          className={fieldClass}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-hint` : undefined}
          {...rest}
        />

        {rightIcon && (
          <span className="input-group__icon input-group__icon--right" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>

      {error && (
        <span id={`${id}-error`} className="input-group__hint input-group__hint--error" role="alert">
          {error}
        </span>
      )}

      {!error && helperText && (
        <span id={`${id}-hint`} className="input-group__hint input-group__hint--helper">
          {helperText}
        </span>
      )}
    </div>
  );
}
