import { useEffect, useId, useRef } from 'react'

// How long the modal takes to fade out, in milliseconds. Matches .modal in index.css.
const CLOSE_TIME = 300

// children is whatever we put between <Modal> and </Modal>.
// compact is for short messages: it is only as tall as its content.
function Modal({ title, onClose, compact = false, children }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeTimer = useRef(null)

  // Open the <dialog> as a modal when this component appears.
  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
    // Cancel a waiting close if this modal is removed first.
    return () => clearTimeout(closeTimer.current)
  }, [])

  // Let the fade-out finish before the parent removes this component.
  function handleClose() {
    closeTimer.current = setTimeout(onClose, CLOSE_TIME)
  }

  return (
    // handleClose runs for the Close button and for the Esc key.
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      aria-labelledby={titleId}
      className={`modal m-auto w-[calc(100%-2rem)] rounded-card bg-white p-6 text-ink shadow-2xl sm:p-10 ${
        compact ? 'max-w-lg' : 'min-h-112 max-w-xl'
      }`}
    >
      <div className="flex items-center justify-between">
        <h2 id={titleId} className="text-3xl font-semibold tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          className="cursor-pointer rounded-full bg-page px-4 py-1.5 text-sm font-medium transition duration-300 hover:bg-black/10 active:scale-95"
        >
          Close
        </button>
      </div>

      <div className="mt-6">{children}</div>
    </dialog>
  )
}

export default Modal
