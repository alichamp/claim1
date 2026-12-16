import Button from './Button'
import styles from './HeroBlock.module.css'

function HeroBlock() {
  return <section className={styles.heroBlock} id="top"><img className={styles.heroPhoto} src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85" alt="Современная деловая архитектура, устремлённая вверх"/><div className={styles.heroGridPattern} aria-hidden="true"/><div className={styles.heroContent}><p className={styles.heroEyebrow}>НЕЗАВИСИМЫЙ БИЗНЕС-КОНСАЛТИНГ</p><h1>Решения,<br />которые ведут<br /><em>вперёд.</em></h1><p className={styles.heroDescription}>Помогаем лидерам видеть главное, действовать точно и создавать устойчивый рост.</p><div className={styles.heroActions}><Button>Наш подход</Button><Button variant="outline" href="#services">Направления <span>↓</span></Button></div></div><div className={styles.heroAside}><span className={styles.asideLine}/><p>Стратегия начинается<br />с правильного вопроса.</p><span className={styles.heroIndex}>01 / 04</span></div><div className={styles.heroCaption}>АРХИТЕКТУРА БУДУЩЕГО · NORTHLINE ADVISORY</div><div className={styles.heroBottom}><span>СТРАТЕГИЯ · ТРАНСФОРМАЦИЯ · РОСТ</span><span>БИШКЕК &nbsp;·&nbsp; РАБОТАЕМ ПО ВСЕМУ МИРУ</span></div></section>
}

export default HeroBlock
