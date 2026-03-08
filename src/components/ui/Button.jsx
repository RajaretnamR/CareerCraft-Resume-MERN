/**
 * Primary UI button with variants and optional magnetic hover.
 */
import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-[#C8F53F] text-[#0A0A0A] hover:bg-[#b8e535] border border-transparent',
  ghost:
    'bg-transparent text-white border border-[#222] hover:border-[#C8F53F] hover:text-[#C8F53F]',
  danger: 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30',
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  magnetic = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none ' +
    (variants[variant] || variants.primary) +
    ' ' +
    className

  if (magnetic) {
    return (
      <motion.button
        className={base}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.button>
    )
  }

  return (
    <motion.button
      className={base}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
