import styles from './HowItWorks.module.css'

const ICONS = {
  camera: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  ),
  sparkle: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
  ),
  bag: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
}

const STEPS = [
  {
    number: '01',
    icon: ICONS.camera,
    title: 'Фотографируй',
    description:
      'Загрузи фото своей одежды в приложение. Мы создадим цифровую копию каждой вещи в твоём гардеробе.',
  },
  {
    number: '02',
    icon: ICONS.sparkle,
    title: 'Получай образы',
    description:
      'ИИ-стилист анализирует твои вещи и составляет стильные луки, учитывая сезон, случай и твои предпочтения.',
  },
  {
    number: '03',
    icon: ICONS.bag,
    title: 'Покупай умнее',
    description:
      'Перед покупкой проверяй, подойдёт ли новая вещь к тому, что уже есть. Больше никаких ненужных трат.',
  },
]

export default function HowItWorks() {
  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Как это работает</span>
          <h2 className={styles.title}>Три простых шага</h2>
          <p className={styles.subtitle}>
            От загрузки одежды до идеального образа — за несколько секунд
          </p>
        </div>

        <div className={styles.steps}>
          {STEPS.map((step, index) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.numberBadge}>{step.number}</div>
                {index < STEPS.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.stepContent}>
                <div className={styles.iconBox}>
                  {step.icon}
                </div>
                <div className={styles.stepText}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
