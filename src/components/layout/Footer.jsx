
import { ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} Nimesh Subedi. All rights reserved.
        </p>

        <a
          href="https://www.linkedin.com/in/nimesh-subedi/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          LinkedIn <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  )
}

export default Footer
