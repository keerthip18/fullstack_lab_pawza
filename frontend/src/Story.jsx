import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'

// How long you see the drawing before it turns into the photo, in milliseconds.
const FLIP_AFTER = 2200

// The pop-up behind the logo: where the name comes from, and the real Milo.
function Story({ onClose }) {
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setFlipped(true), FLIP_AFTER)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Modal title="Why Pawza?" onClose={onClose}>
      {/* The parts appear one after the other: Plaza + Paw = Pawza. */}
      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-2xl bg-page px-4 py-5 text-2xl font-semibold tracking-tight">
        <Part delay={200}>Plaza</Part>
        <Part delay={500} muted>
          +
        </Part>
        <Part delay={700}>Paw</Part>
        <Part delay={1000} muted>
          =
        </Part>
        <Part delay={1300}>
          <span className="text-link">Pawza</span>
        </Part>
      </p>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
        <MiloCard flipped={flipped} onFlip={() => setFlipped(!flipped)} />

        <div className="space-y-4">
          <p>
            A <strong className="font-semibold">plaza</strong> is where you go to buy one thing and
            come home with nine.
          </p>
          <p>
            The <strong className="font-semibold">paw</strong> belongs to Milo: my puppy, our
            founder and Chief Treat Officer.
          </p>
          <p>
            He wanted to call it &ldquo;Milo&rsquo;s&rdquo;. We settled on Pawza, as long as his
            face went on the logo.
          </p>
          <p className="text-muted">
            The drawing is his professional headshot. The photo is him in a meeting. Yes, he plays
            the recorder. No, he doesn&rsquo;t take requests.
          </p>
        </div>
      </div>
    </Modal>
  )
}

function Part({ delay, muted = false, children }) {
  return (
    <span
      className={`animate-rise ${muted ? 'text-muted' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </span>
  )
}

// A card with two sides: the drawing on the front and the photo on the back.
// The back starts turned away, so turning the whole card brings it to the front.
function MiloCard({ flipped, onFlip }) {
  const side = 'absolute inset-0 size-full rounded-2xl backface-hidden'

  return (
    <button
      type="button"
      onClick={onFlip}
      aria-label={flipped ? 'Show the drawing of Milo' : 'Show the photo of Milo'}
      title="Click to flip"
      className="aspect-3/4 w-56 shrink-0 cursor-pointer rounded-2xl perspective-distant"
    >
      <span
        className={`relative block size-full transition-transform duration-1000 ease-smooth transform-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        <span className={`${side} flex items-center justify-center bg-page`}>
          <img src="/milo.svg" alt="" className="size-44" />
        </span>
        <img
          src="/milo.jpg"
          alt=""
          className={`${side} rotate-y-180 object-cover`}
        />
      </span>
    </button>
  )
}

export default Story
