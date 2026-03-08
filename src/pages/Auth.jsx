/**
 * Auth page — split layout: left brand, right form.
 */
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthForm } from '../components/auth/AuthForm'
import { useAuth } from '../hooks/useAuth'

export function Auth() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && user) {
      console.log('[Auth] Redirecting to dashboard')
      navigate('/dashboard', { replace: true })
    }
  }, [user, loading, navigate])

  const onSuccess = () => {
    navigate('/dashboard', { replace: true })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#222] border-t-[#C8F53F] animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col md:flex-row">
      {/* Left — brand + testimonial */}
      <div className="md:w-1/2 relative border-b md:border-b-0 md:border-r border-[#222] p-8 md:p-12 flex flex-col justify-center">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-0 w-64 h-64 bg-[#0d1f0d] rounded-full blur-[80px]" />
        </div>
        <Link to="/" className="font-display text-2xl font-bold text-white relative z-10 flex items-center gap-1.5">
          Resume<span className="text-[#C8F53F]">.</span>AI
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 mt-16"
        >
          <p className="text-xl md:text-2xl text-white/90 font-display font-medium leading-relaxed">
            "Finally a resume builder that actually gets past ATS. Landed 3 interviews in a week."
          </p>
          <p className="mt-4 text-[#666] text-sm">— Beta user</p>
        </motion.div>
        {/* Resume mockup */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="hidden md:block mt-12 rounded-xl border border-[#222] bg-[#1A1A1A] p-4 w-64"
        >
          <div className="h-1.5 w-12 rounded bg-[#333]" />
          <div className="mt-3 h-2 w-3/4 rounded bg-[#222]" />
          <div className="mt-4 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-1.5 rounded bg-[#222] w-full" />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right — form */}
      <div className="md:w-1/2 flex items-center justify-center p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="font-display text-2xl font-bold text-white mb-2">
            {window.location.pathname === '/auth' ? 'Welcome back' : 'Get started'}
          </h1>
          <p className="text-[#666] mb-8">Sign in or create your free account.</p>
          <AuthForm onSuccess={onSuccess} />
        </motion.div>
      </div>
    </div>
  )
}
