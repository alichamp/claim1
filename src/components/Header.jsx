import Button from './Button'
import './Header.css'

function Header() {
  return <header className="site-header"><a className="wordmark" href="#top" aria-label="Northline — главная"><span className="wordmark-mark">N</span><span>NORTHLINE<small>ADVISORY</small></span></a><nav className="main-nav" aria-label="Главная навигация"><a href="#about">О компании</a><a href="#services">Направления</a><a href="#contact">Контакты</a></nav><Button className="header-cta">Связаться</Button></header>
}

export default Header
