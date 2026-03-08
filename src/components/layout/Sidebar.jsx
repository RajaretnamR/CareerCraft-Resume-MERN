/**
 * Dashboard sidebar — nav links and user block.
 * On mobile: drawer toggle.
 */
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/resumes', icon: FileText, label: 'My Resumes' },
  { to: '/dashboard/new', icon: PlusCircle, label: 'Create New' },
  { to: '/dashboard/profile', icon: User, label: 'Profile' },
]

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const { user, signOut } = useAuth()
  const name = user?.displayName || user?.email?.split('@')[0] || 'User'
  const photo = user?.photoURL

  return (
    <>
      <button
        type="button"
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[#1A1A1A] border border-[#222] text-white"
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
      <aside
        className={
          'w-[240px] min-h-screen border-r border-[#222] bg-[#111] flex flex-col fixed left-0 top-0 z-40 transition-transform duration-200 md:translate-x-0 ' +
          (open ? 'translate-x-0' : '-translate-x-full')
        }
      >
      <div className="p-6 border-b border-[#222]">
        <NavLink to="/" className="font-display text-lg font-bold text-white flex items-center gap-1.5">
          Resume<span className="text-[#C8F53F]">.</span>AI
        </NavLink>
      </div>
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ' +
              (isActive
                ? 'bg-[#C8F53F]/10 text-[#C8F53F] border border-[#C8F53F]/30'
                : 'text-[#666] hover:text-white hover:bg-[#1A1A1A]')
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
        <button
          type="button"
          onClick={() => signOut()}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#666] hover:text-red-400 hover:bg-red-500/5 mt-auto"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </nav>
      <div className="p-4 border-t border-[#222] flex items-center gap-3">
        {photo ? (
          <img src={photo} alt="" className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-[#C8F53F] font-display font-bold">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        <span className="text-sm text-[#666] truncate">{name}</span>
      </div>
      </aside>
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
