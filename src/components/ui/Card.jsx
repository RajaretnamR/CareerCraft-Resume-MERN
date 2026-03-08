/**
 * Glassmorphism card with optional hover lift.
 */
import { motion } from 'framer-motion'

export function Card({
  children,
  className = '',
  hover = true,
  ...props
}) {
  return (
    <motion.div
      className={
        'rounded-2xl border border-[#222] bg-[#1A1A1A]/80 backdrop-blur-sm p-6 ' +
        className
      }
      whileHover={hover ? { y: -8, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.5)' } : undefined}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
