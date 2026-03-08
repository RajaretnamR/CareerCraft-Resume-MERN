/**
 * Styled input with label and error support.
 */
import { forwardRef } from 'react'

export const Input = forwardRef(function Input(
  { label, error, className = '', ...props },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm text-[#666] font-medium">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={
          'w-full rounded-xl border bg-[#111] px-4 py-3 text-white placeholder:text-[#666] outline-none transition focus:border-[#C8F53F] focus:ring-1 focus:ring-[#C8F53F]/30 ' +
          (error ? 'border-red-500' : 'border-[#222]') +
          ' ' +
          className
        }
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
})
