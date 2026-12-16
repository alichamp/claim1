import Button from './Button'
import styles from './Header.module.css'

function Header() {
  return <header className={styles.siteHeader}><a className={styles.wordmark} href="#top" aria-label="Northline — главная"><span className={styles.wordmarkMark}>N</span><span>NORTHLINE<small className={styles.wordmarkSmall}>ADVISORY</small></span></a><nav className={styles.mainNav} aria-label="Главная навигация"><a href="#about">О компании</a><a href="#services">Направления</a><a href="#contact">Контакты</a></nav><Button className={styles.headerCta}>Связаться</Button></header>
}

export default Header
