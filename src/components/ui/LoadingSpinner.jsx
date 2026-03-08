/**
 * Centered loading spinner — lime accent.
 */
import { motion } from 'framer-motion'

export function LoadingSpinner({ size = 'md' }) {
  const s = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-12 h-12' : 'w-8 h-8'
  return (
    <div className="flex items-center justify-center p-4">
      <motion.div
        className={`${s} rounded-full border-2 border-[#222] border-t-[#C8F53F]`}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}
