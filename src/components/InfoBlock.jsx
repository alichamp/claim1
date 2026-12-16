import Button from './Button'
import styles from './InfoBlock.module.css'

function InfoBlock({ items }) {
  return <section className={styles.services} id="services"><div className={styles.servicesHeading}><div><p className={styles.eyebrow}>ЧЕМ МЫ ПОМОГАЕМ</p><h2>Работаем с тем,<br />что определяет будущее.</h2></div><p className={styles.servicesSummary}>От первого вопроса до внедрения изменений — рядом на каждом этапе.</p></div><div className={styles.serviceList}>{items.map((item) => <article className={styles.serviceItem} key={item.number}><span className={styles.serviceNumber}>{item.number}</span><div className={styles.serviceCopy}><h3>{item.title}</h3><p>{item.text}</p></div><img className={styles.servicePhoto} src={item.image} alt="" loading="lazy"/><Button variant="outline" href="#contact" className={styles.serviceButton}>Подробнее</Button></article>)}</div></section>
}

export default InfoBlock
