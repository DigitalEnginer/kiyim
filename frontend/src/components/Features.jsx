import styles from './Features.module.css'

const ICONS = {
  wardrobe: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="2"/>
      <line x1="12" y1="3" x2="12" y2="21"/>
      <line x1="7" y1="12" x2="9" y2="12"/>
      <line x1="15" y1="12" x2="17" y2="12"/>
    </svg>
  ),
  ai: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a4 4 0 0 1 4-4z"/>
      <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none"/>
      <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none"/>
      <path d="M9 17c.8.8 2 1.2 3 1.2s2.2-.4 3-1.2"/>
    </svg>
  ),
  shopping: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  capsule: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
}

const FEATURES = [
  {
    icon: ICONS.wardrobe,
    title: 'Цифровой шкаф',
    description:
      'Все твои вещи в одном месте. Фотографируй и систематизируй гардероб, находи забытые вещи.',
  },
  {
    icon: ICONS.ai,
    title: 'ИИ-стилист',
    description:
      'Персональный ИИ составляет образы под любой случай — от офиса до вечеринки.',
  },
  {
    icon: ICONS.shopping,
    title: 'Умные покупки',
    description:
      'Проверяй совместимость перед покупкой. Покупай только то, что носишь.',
  },
  {
    icon: ICONS.capsule,
    title: 'Капсульный гардероб',
    description:
      'ИИ помогает собрать базовый капсульный гардероб, из которого можно составить 30+ образов.',
  },
]

const WARDROBE_ITEMS = [
  { label: 'Пальто', category: 'Верхняя одежда', color: '#c0392b' },
  { label: 'Блуза', category: 'Топы', color: '#8e44ad' },
  { label: 'Джинсы', category: 'Брюки', color: '#2980b9' },
  { label: 'Платье', category: 'Платья', color: '#16a085' },
]

export default function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.header}>
            <span className={styles.tag}>Возможности</span>
            <h2 className={styles.title}>Всё для твоего стиля</h2>
            <p className={styles.subtitle}>
              Kiyim объединяет все инструменты стилиста в одном приложении
            </p>
          </div>

          <div className={styles.featureList}>
            {FEATURES.map((feature) => (
              <div key={feature.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  {feature.icon}
                </div>
                <div className={styles.featureText}>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDesc}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.phoneWrapper}>
            <div className={styles.phone}>
              <div className={styles.phoneScreen}>
                <div className={styles.appBar}>
                  <span className={styles.appBarTitle}>Мой гардероб</span>
                  <span className={styles.appBarCount}>24 вещи</span>
                </div>
                <div className={styles.appTabs}>
                  <span className={`${styles.tab} ${styles.tabActive}`}>Все</span>
                  <span className={styles.tab}>Верх</span>
                  <span className={styles.tab}>Низ</span>
                  <span className={styles.tab}>Обувь</span>
                </div>
                <div className={styles.appGrid}>
                  {WARDROBE_ITEMS.map((item) => (
                    <div key={item.label} className={styles.appCard}>
                      <div className={styles.appCardImg} style={{ background: `${item.color}22`, borderColor: `${item.color}44` }}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/>
                        </svg>
                      </div>
                      <span className={styles.appCardLabel}>{item.label}</span>
                      <span className={styles.appCardCat}>{item.category}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.appOutfit}>
                  <div className={styles.outfitHeader}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    <span>Образ дня</span>
                  </div>
                  <div className={styles.outfitItems}>
                    {['Пальто', 'Блуза', 'Джинсы'].map(i => (
                      <span key={i} className={styles.outfitChip}>{i}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.phoneGlow} />
          </div>
        </div>
      </div>
    </section>
  )
}
