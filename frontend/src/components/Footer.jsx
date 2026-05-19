import styles from './Footer.module.css'

const LINKS = [
  { label: 'Политика конфиденциальности', href: '#' },
  { label: 'Контакты', href: 'mailto:hello@kiyim.kz' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              KI<span>Y</span>IM
            </a>
            <p className={styles.tagline}>
              Твой ИИ-стилист в Казахстане
            </p>
            <p className={styles.city}>
              <span className={styles.cityIcon}>📍</span>
              Алматы, Казахстан
            </p>
          </div>

          <nav className={styles.nav}>
            <span className={styles.navTitle}>Продукт</span>
            <a href="#how-it-works" className={styles.navLink}>Как работает</a>
            <a href="#features" className={styles.navLink}>Возможности</a>
            <a href="#pricing" className={styles.navLink}>Тарифы</a>
            <a href="#waitlist" className={styles.navLink}>Лист ожидания</a>
          </nav>

          <nav className={styles.nav}>
            <span className={styles.navTitle}>Компания</span>
            {LINKS.map((link) => (
              <a key={link.label} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © 2025 Kiyim. Все права защищены.
          </p>
          <p className={styles.madeIn}>
            Сделано с ❤️ в Алматы
          </p>
        </div>
      </div>
    </footer>
  )
}
