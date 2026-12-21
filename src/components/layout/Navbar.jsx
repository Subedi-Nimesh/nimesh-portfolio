
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight"
          aria-label="Nimesh Subedi home"
        >
          NS<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="mailto:nimesh.subedi1@gmail.com"
          className="hidden items-center gap-2 rounded-full border border-accent/50 px-5 py-2.5 text-sm transition-all hover:bg-accent hover:text-background md:flex"
        >
          Let's talk <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-foreground md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-background px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="text-lg text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}

            <a
              href="mailto:nimesh.subedi1@gmail.com"
              onClick={closeMenu}
              className="flex items-center gap-2 text-accent"
            >
              Let's talk <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
