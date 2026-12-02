export interface FieldOption {
  value: string
  label: string
}

interface FormFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  kind?: 'input' | 'select' | 'textarea'
  type?: string
  required?: boolean
  error?: string
  hint?: string
  options?: FieldOption[]
  placeholder?: string
  autoComplete?: string
  min?: string
  max?: string
  rows?: number
  className?: string
}

export default function FormField({
  id,
  label,
  value,
  onChange,
  kind = 'input',
  type = 'text',
  required = false,
  error,
  hint,
  options = [],
  placeholder,
  autoComplete,
  min,
  max,
  rows = 3,
  className = '',
}: FormFieldProps) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: `field__control${error ? ' is-invalid' : ''}`,
  }

  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      {kind === 'select' && (
        <select {...common} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}

      {kind === 'textarea' && (
        <textarea
          {...common}
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {kind === 'input' && (
        <input
          {...common}
          type={type}
          value={value}
          min={min}
          max={max}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {hint && !error && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
