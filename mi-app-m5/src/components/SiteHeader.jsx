import { useState } from 'react'

const links = [
  { href: '#coleccion', label: 'La selección' },
  { href: '#la-idea', label: 'Nuestra idea' },
]

function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a
        className="fixed left-4 top-4 z-50 -translate-y-[200%] bg-ink px-4 py-3 text-sm text-paper focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
        href="#contenido"
      >
        Saltar al contenido
      </a>
      <div className="bg-ink px-4 py-2 text-center text-[10px] font-semibold tracking-[0.16em] text-paper sm:text-xs">
        PIEZAS ÚNICAS, NUEVAS HISTORIAS
        <span className="mx-2 opacity-50" aria-hidden="true">
          ·
        </span>
        ENVÍO GRATUITO DESDE 60 €
      </div>

      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 text-ink backdrop-blur-md dark:border-white/10 dark:bg-night/95 dark:text-paper">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
          aria-label="Navegación principal"
        >
          <a
            href="#inicio"
            className="font-display text-3xl leading-none tracking-[-0.06em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust"
            onClick={closeMenu}
          >
            vuelta<span className="text-rust">.</span>
            <span className="sr-only"> — Inicio</span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {links.map((link) => (
              <a
                className="text-sm hover:text-olive dark:hover:text-moss"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </a>
            ))}
            <button
              aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
              aria-pressed={theme === 'dark'}
              className="grid size-10 place-items-center rounded-full border border-line hover:bg-moss/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust dark:border-white/20 dark:hover:bg-white/10"
              onClick={onToggleTheme}
              type="button"
            >
              {theme === 'dark' ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
                  <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
                </svg>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
              aria-pressed={theme === 'dark'}
              className="grid size-10 place-items-center rounded-full border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust dark:border-white/20"
              onClick={onToggleTheme}
              type="button"
            >
              {theme === 'dark' ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
                  <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
                </svg>
              )}
            </button>
            <button
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="grid size-10 place-items-center rounded-full border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust dark:border-white/20"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            className="border-t border-line px-5 py-3 md:hidden dark:border-white/10"
            id="mobile-menu"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {links.map((link) => (
                <a
                  className="border-b border-line py-3 text-sm last:border-0 dark:border-white/10"
                  href={link.href}
                  key={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default SiteHeader
