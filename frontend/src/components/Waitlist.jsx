import { useState } from 'react'
import axios from 'axios'
import styles from './Waitlist.module.css'

const API_URL = import.meta.env.VITE_API_URL
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // null | 'success' | 'error'
  const [message, setMessage] = useState('')
  const [position, setPosition] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!EMAIL_REGEX.test(email)) {
      setStatus('error')
      setMessage('Введи корректный email')
      return
    }

    setLoading(true)
    setStatus(null)
    setMessage('')

    try {
      const res = await axios.post(`${API_URL}/api/waitlist`, { email })
      setStatus('success')
      setPosition(res.data.position || null)
      setMessage(
        res.data.position
          ? `Ты #${res.data.position} в листе ожидания! 🎉`
          : 'Ты в листе ожидания! 🎉'
      )
    } catch (err) {
      setStatus('error')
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
    <section className={styles.section} id="waitlist">
      <div className={styles.bg}>
        <div className={styles.glow} />
      </div>

      <div className={styles.container}>
        <span className={styles.tag}>Ограниченный доступ</span>
        <h2 className={styles.title}>
          Будь первым,<br />кто попробует Kiyim
        </h2>
        <p className={styles.subtitle}>
          Мы запускаемся в Алматы. Оставь email — получи ранний доступ
          и специальные условия на первый год.
        </p>

        {status === 'success' ? (
          <div className={styles.successCard}>
            <div className={styles.successIcon}>🎉</div>
            <h3 className={styles.successTitle}>{message}</h3>
            <p className={styles.successText}>
              Мы пришлём письмо, когда Kiyim откроется для тебя.
              Следи за новостями в соцсетях.
            </p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={`${styles.inputGroup} ${status === 'error' ? styles.inputError : ''}`}>
              <div className={styles.inputIcon}>✉</div>
              <input
                type="email"
                className={styles.input}
                placeholder="твой@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status === 'error') {
                    setStatus(null)
                    setMessage('')
                  }
                }}
                disabled={loading}
                autoComplete="email"
              />
            </div>

            {status === 'error' && (
              <p className={styles.errorMsg}>{message}</p>
            )}

            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? (
                <>
                  <span className={styles.spinner} />
                  Регистрируем...
                </>
              ) : (
                'Получить ранний доступ'
              )}
            </button>

            <p className={styles.terms}>
              Нажимая кнопку, ты соглашаешься с политикой конфиденциальности.
              Спам не рассылаем.
            </p>
          </form>
        )}

        <div className={styles.perks}>
          {['Бесплатный пробный период', 'Скидка 30% навсегда', 'Приоритетная поддержка'].map(
            (perk) => (
              <div key={perk} className={styles.perk}>
                <span className={styles.perkCheck}>✓</span>
                {perk}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
