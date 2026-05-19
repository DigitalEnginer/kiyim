import { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './Hero.module.css'

const API_URL = import.meta.env.VITE_API_URL

export default function Hero() {
  const [email, setEmail] = useState('')
  const [count, setCount] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    axios
      .get(`${API_URL}/api/waitlist/count`)
      .then((res) => setCount(res.data.count))
      .catch(() => setCount(127))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setMessage('Введи корректный email')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const res = await axios.post(`${API_URL}/api/waitlist`, { email })
      setSuccess(true)
      setCount((c) => (c !== null ? c + 1 : null))
      setMessage(`Ты #${res.data.position || (count ? count + 1 : '')} в листе ожидания! 🎉`)
    } catch (err) {
      if (err.response?.status === 409) {
        setMessage('Этот email уже зарегистрирован')
      } else if (err.response?.status === 400) {
        setMessage('Введи корректный email')
      } else {
        setMessage('Что-то пошло не так. Попробуй ещё раз.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          ИИ-стилист нового поколения
        </div>

        <h1 className={styles.title}>
          Твой личный<br />
          <span className={styles.accent}>ИИ-стилист</span>
        </h1>

        <p className={styles.subtitle}>
          Создай цифровой гардероб, получай стильные образы каждый день
          и покупай умнее — всё в одном приложении для Казахстана.
        </p>

        {!success ? (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputWrapper}>
              <input
                type="email"
                className={styles.input}
                placeholder="Введи свой email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <button type="submit" className={styles.btn} disabled={loading}>
                {loading ? <span className={styles.spinner} /> : 'Войти в список'}
              </button>
            </div>
            {message && (
              <p className={`${styles.formMsg} ${styles.error}`}>{message}</p>
            )}
          </form>
        ) : (
          <div className={styles.successBox}>
            <p className={styles.successText}>{message}</p>
            <p className={styles.successSub}>Мы сообщим тебе, когда Kiyim запустится.</p>
          </div>
        )}

        {count !== null && (
          <div className={styles.counter}>
            <span className={styles.counterDot} />
            <span>
              Уже <strong>{count.toLocaleString('ru-RU')}</strong> человек в листе ожидания
            </span>
          </div>
        )}

        <div className={styles.scroll}>
          <div className={styles.scrollIcon}>
            <div className={styles.scrollDot} />
          </div>
          <span>Узнать больше</span>
        </div>
      </div>
    </section>
  )
}
