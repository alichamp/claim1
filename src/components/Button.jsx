import styles from './Button.module.css'

function Button({ children, href = '#contact', variant = 'light', className = '' }) {
  return <a className={`${styles.button} ${styles[variant]} ${className}`} href={href}>{children}<span aria-hidden="true">↗</span></a>
}

export default Button
