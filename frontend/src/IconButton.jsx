// title is the tooltip. label tells screen readers which customer it is for.
function IconButton({ title, label, onClick, danger = false, children }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={label}
      onClick={onClick}
      className={`cursor-pointer rounded-full p-1.5 transition duration-300 active:scale-90 sm:p-2 ${
        danger ? 'text-red-600 hover:bg-red-600/10' : 'text-link hover:bg-link/10'
      }`}
    >
      {children}
    </button>
  )
}

export default IconButton
