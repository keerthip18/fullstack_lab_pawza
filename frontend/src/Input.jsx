import { inputStyle } from './inputStyle.js'

// ...props passes everything else (type, required, maxLength) on to the <input>.
function Input({ label, name, errors, ...props }) {
  const message = errors[name]?.join(' ')

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(message)}
        aria-describedby={message ? `${name}-error` : undefined}
        className={inputStyle}
        {...props}
      />
      {message && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
          {message}
        </p>
      )}
    </div>
  )
}

export default Input
