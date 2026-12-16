import Button from './Button'
import styles from './Footer.module.css'

function Footer() {
  return <footer className={styles.siteFooter}><div className={styles.footerTop}><a className={`${styles.wordmark} ${styles.footerWordmark}`} href="#top"><span className={styles.wordmarkMark}>N</span><span>NORTHLINE<small className={styles.wordmarkSmall}>ADVISORY</small></span></a><p>Помогаем увидеть путь<br />и уверенно пройти его.</p><Button href="mailto:hello@northline.example">hello@northline.example</Button></div><div className={styles.footerBottom}><span>© 2026 NORTHLINE ADVISORY</span><span>СТРАТЕГИЯ С ЯСНЫМ НАПРАВЛЕНИЕМ</span><a href="#top">НАВЕРХ ↑</a></div></footer>
}

export default Footer
