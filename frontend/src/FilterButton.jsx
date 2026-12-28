// One of the rounded buttons above a table that narrow down what it shows.
function FilterButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition duration-300 active:scale-95 ${
        active ? 'bg-ink text-white' : 'bg-white hover:bg-black/10'
      }`}
    >
      {children}
    </button>
  )
}

export default FilterButton
