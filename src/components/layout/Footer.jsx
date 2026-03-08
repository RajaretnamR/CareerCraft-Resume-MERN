/**
 * Minimal footer — logo, copyright, links.
 */
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-[#222] bg-[#0A0A0A] py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="font-display text-lg font-bold text-white flex items-center gap-1.5">
          Resume<span className="text-[#C8F53F]">.</span>AI
        </Link>
        <div className="flex items-center gap-6 text-sm text-[#666]">
          <Link to="/#features" className="hover:text-white transition">Features</Link>
          <Link to="/auth" className="hover:text-white transition">Sign In</Link>
          <a href="#" className="hover:text-white transition">Privacy</a>
        </div>
        <p className="text-sm text-[#666]">© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
      </div>
    </footer>
  )
}
