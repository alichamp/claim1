import Header from './components/Header'
import HeroBlock from './components/HeroBlock'
import InfoBlock from './components/InfoBlock'
import Footer from './components/Footer'
import styles from './App.module.css'

const services = [
  { number: '01', title: 'Стратегия роста', text: 'Находим точки роста и превращаем амбиции бизнеса в конкретный план действий.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=80' },
  { number: '02', title: 'Операционная эффективность', text: 'Помогаем командам работать слаженно, а процессам — приносить измеримый результат.', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=500&q=80' },
  { number: '03', title: 'Трансформация бизнеса', text: 'Проводим компании через изменения, сохраняя фокус на главном — людях и целях.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=80' },
]

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroBlock />
        <section className={`${styles.intro} ${styles.sectionWrap}`} id="about">
          <p className={styles.eyebrow}>ПАРТНЁР ДЛЯ ВАЖНЫХ РЕШЕНИЙ</p>
          <div className={styles.introGrid}>
            <h2>Ясность в сложном.<br />Результат в важном.</h2>
            <p>Northline — независимая консалтинговая компания. Мы помогаем руководителям принимать уверенные решения и строить бизнес, который готов к будущему.</p>
          </div>
          <div className={styles.metrics}>
            <div><strong>12<span>+</span></strong><small>лет помогаем бизнесу</small></div>
            <div><strong>80</strong><small>проектов в разных отраслях</small></div>
            <div><strong>9</strong><small>стран присутствия клиентов</small></div>
          </div>
        </section>
        <InfoBlock items={services} />
        <section className={`${styles.contact} ${styles.sectionWrap}`} id="contact">
          <div><p className={styles.eyebrow}>НАЧНЁМ С ДИАЛОГА</p><h2>У вашей следующей<br />главы есть план.</h2></div>
          <a className={styles.contactLink} href="mailto:hello@northline.example">Обсудить задачу <span>↗</span></a>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
