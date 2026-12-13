import Button from './Button'
import './InfoBlock.css'

function InfoBlock({ items }) {
  return <section className="services section-wrap" id="services"><div className="services-heading"><div><p className="eyebrow">ЧЕМ МЫ ПОМОГАЕМ</p><h2>Работаем с тем,<br />что определяет будущее.</h2></div><p className="services-summary">От первого вопроса до внедрения изменений — рядом на каждом этапе.</p></div><div className="service-list">{items.map((item) => <article className="service-item" key={item.number}><span className="service-number">{item.number}</span><div className="service-copy"><h3>{item.title}</h3><p>{item.text}</p></div><img className="service-photo" src={item.image} alt="" loading="lazy"/><Button variant="outline" href="#contact" className="service-button">Подробнее</Button></article>)}</div></section>
}

export default InfoBlock
