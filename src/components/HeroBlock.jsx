import Button from './Button'
import './HeroBlock.css'

function HeroBlock() {
  return <section className="hero-block" id="top"><img className="hero-photo" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85" alt="Современная деловая архитектура, устремлённая вверх"/><div className="hero-grid-pattern" aria-hidden="true"/><div className="hero-content"><p className="eyebrow hero-eyebrow">НЕЗАВИСИМЫЙ БИЗНЕС-КОНСАЛТИНГ</p><h1>Решения,<br />которые ведут<br /><em>вперёд.</em></h1><p className="hero-description">Помогаем лидерам видеть главное, действовать точно и создавать устойчивый рост.</p><div className="hero-actions"><Button>Наш подход</Button><Button variant="outline" href="#services">Направления <span>↓</span></Button></div></div><div className="hero-aside"><span className="aside-line"/><p>Стратегия начинается<br />с правильного вопроса.</p><span className="hero-index">01 / 04</span></div><div className="hero-caption">АРХИТЕКТУРА БУДУЩЕГО · NORTHLINE ADVISORY</div><div className="hero-bottom"><span>СТРАТЕГИЯ · ТРАНСФОРМАЦИЯ · РОСТ</span><span>БИШКЕК &nbsp;·&nbsp; РАБОТАЕМ ПО ВСЕМУ МИРУ</span></div></section>
}

export default HeroBlock
