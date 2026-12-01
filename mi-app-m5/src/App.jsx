import { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import { products } from './data/products.js'

const productCategories = ['Todas', 'Abrigos', 'Camisas', 'Chaquetas', 'Vestidos']

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem('vuelta-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const visibleProducts =
    selectedCategory === 'Todas'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('vuelta-theme', theme)
  }, [theme])

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-night dark:text-paper">
      <SiteHeader
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        theme={theme}
      />

      <main id="contenido" tabIndex="-1">
        <section
          aria-labelledby="hero-title"
          className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 md:grid-cols-[0.92fr_1.08fr] md:gap-8 md:pb-24 lg:gap-16 lg:pt-20"
          id="inicio"
        >
          <div className="relative z-10 animate-fade-up md:py-8">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-olive sm:text-xs dark:text-moss">
              <span className="h-px w-8 bg-rust" aria-hidden="true" />
              MODA CIRCULAR · PIEZAS ÚNICAS
            </p>
            <h1
              className="max-w-xl font-display text-[clamp(3.15rem,11vw,6.6rem)] leading-[0.92] tracking-[-0.065em] sm:text-[clamp(4rem,8vw,6.6rem)]"
              id="hero-title"
            >
              Prendas con <span className="text-olive dark:text-moss">otra historia.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted sm:mt-7 sm:text-base sm:leading-8">
              Una selección pequeña, hecha con ojo. Piezas únicas que ya existen y están listas
              para encontrar nuevo armario.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-9">
              <a
                className="inline-flex min-h-12 items-center gap-3 bg-olive px-5 text-xs font-semibold tracking-[0.08em] text-paper hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust dark:bg-moss dark:text-night dark:hover:bg-paper"
                href="#coleccion"
              >
                EXPLORAR LA SELECCIÓN
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                  <path d="M3.5 10h13m-5-5 5 5-5 5" />
                </svg>
              </a>
              <a
                className="text-xs font-medium underline decoration-line underline-offset-4 hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust dark:decoration-white/30 dark:hover:text-moss"
                href="#la-idea"
              >
                Conoce Vuelta
              </a>
            </div>
            <div className="mt-10 flex items-center gap-3 border-t border-line pt-5 text-[10px] uppercase tracking-[0.13em] text-muted sm:mt-14 dark:border-white/10">
              <span className="grid size-8 place-items-center rounded-full border border-olive/30 font-display text-base text-olive dark:border-moss/40 dark:text-moss">
                1
              </span>
              Cada prenda, una sola vez
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[35rem] md:ml-auto">
            <div className="relative aspect-[0.88] overflow-hidden bg-moss dark:bg-white/5">
              <img
                alt="Look urbano de segunda mano con abrigo azul en una plaza histórica"
                className="size-full object-cover object-[center_38%]"
                decoding="async"
                fetchPriority="high"
                height="1350"
                src="/images/hero-look.jpg"
                width="900"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-[10px] font-medium tracking-[0.18em] text-white sm:bottom-7 sm:left-7">
                ARCHIVO VUELTA · Nº 04
              </p>
            </div>
            <div className="absolute -bottom-5 right-3 grid size-[5.5rem] place-items-center rounded-full border border-paper bg-rust text-center text-[9px] font-semibold leading-4 tracking-[0.12em] text-paper shadow-lg dark:bg-[#994b39] sm:-bottom-6 sm:-right-5 sm:size-28 sm:text-[10px]">
              ELEGIDA
              <br />
              PARA VOLVER
              <br />
              A SALIR
            </div>
            <span
              aria-hidden="true"
              className="absolute -left-3 top-8 hidden h-20 w-20 border border-olive/30 md:block dark:border-moss/30"
            />
          </div>
        </section>

        <section
          aria-label="Lo que hace especial a Vuelta"
          className="border-y border-line bg-[#eeeae0] dark:border-white/10 dark:bg-[#292b25]"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-5 py-5 text-center sm:grid-cols-3 sm:px-8 sm:py-6">
            {['Piezas revisadas una a una', 'Colecciones pequeñas', 'Una sola unidad por prenda'].map(
              (item) => (
                <p
                  className="text-[9px] font-semibold tracking-[0.16em] text-olive sm:text-[10px] dark:text-moss"
                  key={item}
                >
                  {item.toUpperCase()}
                </p>
              ),
            )}
          </div>
        </section>

        <section
          aria-labelledby="collection-title"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:py-28"
          id="coleccion"
        >
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-rust">
                LA SELECCIÓN · Nº 04
              </p>
              <h2
                className="max-w-2xl font-display text-4xl leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl"
                id="collection-title"
              >
                Lo que ya existe merece volver.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-6 text-muted sm:text-sm">
              Cada pieza se revisa y se fotografía antes de llegar aquí. Cuando encuentra casa,
              deja su sitio a la siguiente.
            </p>
          </div>
          <div className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
            <div
              aria-label="Filtrar prendas por categoría"
              className="flex flex-wrap gap-2"
              role="group"
            >
              {productCategories.map((category) => {
                const isSelected = selectedCategory === category

                return (
                  <button
                    aria-pressed={isSelected}
                    className={`min-h-10 rounded-full px-4 text-[10px] font-semibold tracking-[0.08em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust ${
                      isSelected
                        ? 'bg-olive text-paper dark:bg-moss dark:text-night'
                        : 'border border-line text-ink hover:border-olive hover:text-olive dark:border-white/15 dark:text-paper dark:hover:border-moss dark:hover:text-moss'
                    }`}
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    type="button"
                  >
                    {category}
                  </button>
                )
              })}
            </div>
            <p aria-live="polite" className="text-[10px] font-medium text-muted">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'prenda' : 'prendas'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-6 xl:grid-cols-4 xl:gap-x-5">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="mt-8 border-t border-line pt-4 text-[10px] text-muted dark:border-white/10">
            Colección de muestra · prendas y precios ficticios
          </p>
        </section>

        <section
          aria-labelledby="idea-title"
          className="scroll-mt-24 bg-[#e9e5d9] dark:bg-[#292b25]"
          id="la-idea"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 lg:py-28">
            <div className="md:sticky md:top-32 md:self-start">
              <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-rust">
                MENOS, PERO MEJOR ELEGIDO
              </p>
              <h2
                className="max-w-lg font-display text-4xl leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl"
                id="idea-title"
              >
                No es otra prenda. Es tu próxima favorita.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                Vuelta nace de una idea sencilla: buscar prendas con carácter, cuidarlas y
                ponerlas de nuevo en circulación. Sin grandes promesas; solo buenas piezas y
                ganas de que sigan rodando.
              </p>
            </div>

            <div className="divide-y divide-olive/20 border-y border-olive/20 dark:divide-white/15 dark:border-white/15">
              {[
                {
                  number: '01',
                  title: 'Buscamos',
                  text: 'Elegimos prendas por su corte, tejido y personalidad.',
                },
                {
                  number: '02',
                  title: 'Revisamos',
                  text: 'Comprobamos cada pieza y describimos su estado con claridad.',
                },
                {
                  number: '03',
                  title: 'Vuelve a salir',
                  text: 'La publicamos una sola vez, lista para encontrar otro armario.',
                },
              ].map((step) => (
                <article className="grid grid-cols-[2.5rem_1fr] gap-3 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-8" key={step.number}>
                  <span className="pt-1 font-display text-lg text-rust">{step.number}</span>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl">{step.title}</h3>
                    <p className="mt-2 max-w-md text-xs leading-6 text-muted sm:text-sm">
                      {step.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="final-cta-title"
          className="bg-olive px-5 py-16 text-paper sm:px-8 sm:py-20 lg:py-24"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-paper">
                TU PRÓXIMO HALLAZGO TE ESPERA
              </p>
              <h2
                className="max-w-2xl font-display text-4xl leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl"
                id="final-cta-title"
              >
                Dale otra vuelta a tu forma de vestir.
              </h2>
            </div>
            <a
              className="inline-flex min-h-12 shrink-0 items-center gap-3 border border-paper/60 px-5 text-xs font-semibold tracking-[0.08em] hover:bg-paper hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
              href="#coleccion"
            >
              VER LA SELECCIÓN
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                <path d="M3.5 10h13m-5-5 5 5-5 5" />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-paper px-5 py-8 text-ink dark:bg-night dark:text-paper sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <a className="font-display text-2xl tracking-[-0.06em]" href="#inicio">
            vuelta<span className="text-rust">.</span>
          </a>
          <nav aria-label="Enlaces del pie" className="flex gap-5 text-xs text-muted">
            <a className="hover:text-ink dark:hover:text-paper" href="#coleccion">
              Colección
            </a>
            <a className="hover:text-ink dark:hover:text-paper" href="#la-idea">
              Nuestra idea
            </a>
          </nav>
          <p className="text-[10px] text-muted">© 2026 Vuelta · Proyecto conceptual</p>
        </div>
      </footer>
    </div>
  )
}

export default App
