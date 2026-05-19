import styles from './Pricing.module.css'

const PLANS = [
  {
    name: 'Бесплатно',
    price: '0',
    period: '/мес',
    description: 'Начни знакомство с Kiyim',
    features: [
      'До 30 вещей в гардеробе',
      '5 образов в день',
      'Базовая совместимость',
      'Мобильное приложение',
    ],
    cta: 'Начать бесплатно',
    popular: false,
    highlight: false,
  },
  {
    name: 'Премиум',
    price: '2 990',
    period: '/мес',
    description: 'Полный доступ к ИИ-стилисту',
    features: [
      'Неограниченный гардероб',
      'Безлимитные образы',
      'ИИ-стилист 24/7',
      'Проверка покупок',
      'Капсульный гардероб',
      'Приоритетная поддержка',
    ],
    cta: 'Попробовать Премиум',
    popular: true,
    highlight: true,
  },
  {
    name: 'Годовой',
    price: '1 990',
    period: '/мес',
    description: 'Экономия 33% при оплате год',
    features: [
      'Всё из Премиум',
      'Экономия 12 000₸ в год',
      'Ранний доступ к функциям',
      'Персональный онбординг',
      'Эксклюзивные подборки',
    ],
    cta: 'Выбрать годовой',
    popular: false,
    highlight: false,
    badge: 'Выгоднее всего',
  },
]

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Тарифы</span>
          <h2 className={styles.title}>Простые и прозрачные цены</h2>
          <p className={styles.subtitle}>
            Начни бесплатно, переходи на премиум когда будешь готов
          </p>
        </div>

        <div className={styles.cards}>
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.card} ${plan.highlight ? styles.highlighted : ''}`}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>Популярный</div>
              )}
              {plan.badge && !plan.popular && (
                <div className={`${styles.popularBadge} ${styles.saveBadge}`}>
                  {plan.badge}
                </div>
              )}

              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>

              <div className={styles.priceRow}>
                <span className={styles.currency}>₸</span>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>

              <ul className={styles.featureList}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <span className={styles.check}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`${styles.planBtn} ${plan.highlight ? styles.planBtnAccent : ''}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className={styles.note}>
          Карты любых казахстанских банков · Без скрытых платежей · Отмена в любой момент
        </p>
      </div>
    </section>
  )
}
