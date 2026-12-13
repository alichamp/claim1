import Button from './Button'
import './Footer.css'

function Footer() {
  return <footer className="site-footer"><div className="footer-top"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">N</span><span>NORTHLINE<small>ADVISORY</small></span></a><p>Помогаем увидеть путь<br />и уверенно пройти его.</p><Button href="mailto:hello@northline.example">hello@northline.example</Button></div><div className="footer-bottom"><span>© 2026 NORTHLINE ADVISORY</span><span>СТРАТЕГИЯ С ЯСНЫМ НАПРАВЛЕНИЕМ</span><a href="#top">НАВЕРХ ↑</a></div></footer>
}

export default Footer
