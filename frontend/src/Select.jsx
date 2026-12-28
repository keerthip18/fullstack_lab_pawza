import { inputStyle } from './inputStyle.js'

// A dropdown with a label above it. children is the list of <option>s.
function Select({ label, name, children, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      <select id={name} name={name} className={inputStyle} {...props}>
        {children}
      </select>
    </div>
  )
}

export default Select
