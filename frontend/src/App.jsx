import { useState, useSyncExternalStore } from 'react'
import ApiPanel from './ApiPanel.jsx'
import Checkout from './Checkout.jsx'
import CustomerList from './CustomerList.jsx'
import OrderList from './OrderList.jsx'
import ProductList from './ProductList.jsx'
import Story from './Story.jsx'

const PAGES = {
  customers: {
    title: 'Customers',
    tagline: 'Everyone you look after, in one place.',
    Content: CustomerList,
  },
  products: {
    title: 'Products',
    tagline: 'Everything you sell, in one place.',
    Content: ProductList,
  },
  orders: {
    title: 'Orders',
    tagline: 'Every sale, from pending to delivered.',
    Content: OrderList,
  },
  checkout: {
    title: 'Checkout',
    tagline: 'Find it, add it, check it out.',
    Content: Checkout,
  },
}

// The page is the part of the address after #, so localhost:5173/#products opens
// Products. Refresh and the back button then work without any extra code.
function subscribeToPage(listener) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function getPage() {
  const name = window.location.hash.slice(1)
  return Object.hasOwn(PAGES, name) ? name : 'customers'
}

function App() {
  const page = useSyncExternalStore(subscribeToPage, getPage)
  const { title, tagline, Content } = PAGES[page]

  // localStorage remembers the choice after a refresh. It only stores text.
  const [showApi, setShowApi] = useState(() => localStorage.getItem('showApi') === 'true')

  const [showStory, setShowStory] = useState(false)

  function toggleApi() {
    localStorage.setItem('showApi', String(!showApi))
    setShowApi(!showApi)
  }

  return (
    <>
      {/* The see-through bar that stays at the top while you scroll. */}
      <header className="sticky top-0 z-10 bg-page/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-2.5 px-6">
          <button
            type="button"
            onClick={() => setShowStory(true)}
            aria-label="The story of Pawza"
            title="The story of Pawza"
            className="group flex shrink-0 cursor-pointer items-center gap-2.5"
          >
            <img
              src="/milo.svg"
              alt=""
              className="size-10 transition-transform duration-500 ease-smooth group-hover:scale-110 group-hover:-rotate-6"
            />
            <span className="hidden font-semibold sm:inline">Pawza</span>
          </button>
          <nav className="flex gap-2 text-[13px] sm:ml-6 sm:gap-6 sm:text-sm">
            {Object.entries(PAGES).map(([name, { title }]) => (
              <a
                key={name}
                href={`#${name}`}
                aria-current={name === page ? 'page' : undefined}
                className="text-muted transition-colors duration-300 hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-ink"
              >
                {title}
              </a>
            ))}
          </nav>
          <Switch label="API activity" checked={showApi} onChange={toggleApi} />
        </div>
      </header>

      {/* When the panel is open, leave room for it: on the right on a wide
          screen, at the bottom on a small one. */}
      <div
        className={`transition-[padding] duration-500 ease-smooth ${showApi ? 'pb-[55vh] lg:pr-96 lg:pb-0' : ''}`}
      >
        {/* key makes the page animate in again when you switch. */}
        <main key={page} className="mx-auto max-w-5xl px-6 pb-24">
          <div className="flex animate-rise flex-col gap-4 py-14 sm:py-20 md:flex-row md:items-end md:justify-between">
            <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">{title}</h1>
            <p className="max-w-xs text-2xl leading-tight text-balance font-semibold md:text-right">
              {tagline}
            </p>
          </div>

          <Content />
        </main>
      </div>

      {showApi && <ApiPanel />}
      {showStory && <Story onClose={() => setShowStory(false)} />}
    </>
  )
}

function Switch({ label, checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={onChange}
      className="group ml-auto flex cursor-pointer items-center gap-2.5 text-sm"
    >
      {/* Only the first word on a phone, where there is less room. */}
      <span className="max-[380px]:hidden sm:hidden">{label.split(' ')[0]}</span>
      <span className="hidden sm:inline">{label}</span>
      <span className="h-6 w-10 rounded-full bg-black/20 p-0.5 transition-colors duration-300 group-aria-checked:bg-green-600">
        <span className="block size-5 rounded-full bg-white shadow transition-transform duration-300 ease-smooth group-aria-checked:translate-x-4" />
      </span>
    </button>
  )
}

export default App
