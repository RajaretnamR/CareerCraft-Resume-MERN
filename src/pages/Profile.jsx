/**
 * Simple profile page — show user info from Firebase.
 */
import { motion } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { Card } from '../components/ui/Card'

export function Profile() {
  const { user } = useAuth()
  const email = user?.email || '—'
  const name = user?.displayName || '—'
  const photo = user?.photoURL

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="font-display text-2xl font-bold text-white mb-6">Profile</h1>
      <Card hover={false} className="max-w-md">
        <div className="flex items-center gap-4">
          {photo ? (
            <img src={photo} alt="" className="w-16 h-16 rounded-full object-cover" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#C8F53F]/10 flex items-center justify-center text-[#C8F53F] font-display text-2xl font-bold">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <p className="font-display font-semibold text-white">{name}</p>
            <p className="text-sm text-[#666]">{email}</p>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
