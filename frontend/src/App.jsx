import { useState } from 'react'
import ApiPanel from './ApiPanel.jsx'
import CustomerList from './CustomerList.jsx'

function App() {
  // localStorage remembers the choice after a refresh. It only stores text.
  const [showApi, setShowApi] = useState(() => localStorage.getItem('showApi') === 'true')

  function toggleApi() {
    localStorage.setItem('showApi', String(!showApi))
    setShowApi(!showApi)
  }

  return (
    <>
      {/* The see-through bar that stays at the top while you scroll. */}
      <header className="sticky top-0 z-10 bg-page/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-2.5 px-6">
          {/* alt is empty because the name is written right next to it. */}
          <img
            src="/milo.svg"
            alt=""
            className="size-10 transition-transform duration-500 ease-smooth hover:scale-110 hover:-rotate-6"
          />
          <span className="font-semibold">Pawza</span>
          <Switch label="API activity" checked={showApi} onChange={toggleApi} />
        </div>
      </header>

      {/* When the panel is open, leave room for it: on the right on a wide
          screen, at the bottom on a small one. */}
      <div
        className={`transition-[padding] duration-500 ease-smooth ${showApi ? 'pb-[55vh] lg:pr-96 lg:pb-0' : ''}`}
      >
        <main className="mx-auto max-w-5xl px-6 pb-24">
          <div className="flex animate-rise flex-col gap-4 py-14 sm:py-20 md:flex-row md:items-end md:justify-between">
            <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">Customers</h1>
            <p className="max-w-xs text-2xl leading-tight text-balance font-semibold md:text-right">
              Everyone you look after, in one place.
            </p>
          </div>

          <CustomerList />
        </main>
      </div>

      {showApi && <ApiPanel />}
    </>
  )
}

function Switch({ label, checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="group ml-auto flex cursor-pointer items-center gap-2.5 text-sm"
    >
      {label}
      <span className="h-6 w-10 rounded-full bg-black/20 p-0.5 transition-colors duration-300 group-aria-checked:bg-green-600">
        <span className="block size-5 rounded-full bg-white shadow transition-transform duration-300 ease-smooth group-aria-checked:translate-x-4" />
      </span>
    </button>
  )
}

export default App
