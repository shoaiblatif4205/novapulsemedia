import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Button({ children, to, href, variant = 'primary', size = 'md', onClick, className = '', ...props }) {
  const base = 'inline-flex items-center gap-2 font-heading font-semibold rounded-full transition-all duration-300 cursor-pointer'
  const sizes = { sm: 'px-5 py-2 text-sm', md: 'px-7 py-3 text-base', lg: 'px-9 py-4 text-lg' }
  const variants = {
    primary: 'gradient-bg text-white hover:shadow-brand hover:scale-105',
    outline: 'border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white',
    ghost: 'text-brand-green hover:bg-brand-green/10',
    white: 'bg-white text-brand-navy hover:bg-gray-100',
  }
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
  return (
    <motion.button whileTap={{ scale: 0.97 }} className={cls} onClick={onClick} {...props}>
      {children}
    </motion.button>
  )
}
