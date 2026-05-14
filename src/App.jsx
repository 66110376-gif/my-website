import Chicken from "./Chinken";


export default function App() {

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-gray-50">

      <header className="px-4 py-6 bg-white border-b border-gray-200 sm:px-8">
        <div className="flex items-center justify-between mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold tracking-tight text-indigo-600">
            IG342 Template
          </h1>
          <nav className="hidden space-x-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#" className="transition hover:text-indigo-500">Home</a>
            <a href="#" className="transition hover:text-indigo-500">Features</a>
            <a href="#" className="transition hover:text-indigo-500">About</a>
          </nav>
        </div>
      </header>

      <main className="flex items-center justify-center flex-grow p-6">
       <Chicken/>
      </main>

      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <p className="text-sm tracking-widest text-gray-400 uppercase">
            Copyright 2026 DPU
          </p>
        </div>
      </footer>

    </div>
  )
}