import './Button.css'

function Button({ children, href = '#contact', variant = 'light', className = '' }) {
  return <a className={`button button--${variant} ${className}`} href={href}>{children}<span aria-hidden="true">↗</span></a>
}

export default Button
