# Kiyim — ИИ-стилист для Казахстана и ЦА

Личный ИИ-стилист: фотографируй одежду, получай образы, покупай умнее.

**Production:**
- Frontend: https://kiyim-green.vercel.app
- Backend API: https://kiyim-1.onrender.com
- API Docs: https://kiyim-1.onrender.com/docs

---

## Стек

| Уровень | Технология |
|---|---|
| Frontend | React 18 + Vite + CSS Modules |
| Backend | Python 3.11 + FastAPI |
| База данных | MongoDB Atlas |
| Деплой фронта | Vercel |
| Деплой бэка | Render |

---

## Структура проекта

```
kiyim/
├── backend/
│   ├── main.py           # FastAPI app, CORS, lifespan
│   ├── database.py       # Motor async MongoDB client
│   ├── models.py         # Pydantic v2 модели
│   ├── routes/
│   │   └── waitlist.py   # POST /api/waitlist, GET /api/waitlist/count
│   └── requirements.txt
└── frontend/
    └── src/
        ├── App.jsx
        └── components/
            ├── Navbar.jsx
            ├── Hero.jsx
            ├── HowItWorks.jsx
            ├── Features.jsx
            ├── Pricing.jsx
            ├── Waitlist.jsx
            └── Footer.jsx
```

---

## API

### `POST /api/waitlist`
Добавить email в лист ожидания.

```json
// Request
{ "email": "user@example.com" }

// Response 201
{ "success": true, "position": 42 }

// Error 409 — email уже зарегистрирован
// Error 400 — невалидный email
```

### `GET /api/waitlist/count`
```json
{ "count": 41 }
```

---

## Локальная разработка

### Бэкенд
```bash
cd backend
pip install -r requirements.txt
# Создай .env с MONGODB_URL и DB_NAME
uvicorn main:app --reload --port 8000
```

### Фронтенд
```bash
cd frontend
npm install
# .env: VITE_API_URL=http://localhost:8000
npm run dev
```

---

## Деплой

### Render (бэкенд)
- Root Directory: `backend`
- Build: `pip install -r requirements.txt`
- Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Env vars: `MONGODB_URL`, `DB_NAME=kiyim`

### Vercel (фронтенд)
- Root Directory: `frontend`
- Framework: Vite
- Env vars: `VITE_API_URL=https://kiyim-1.onrender.com`

---

## Дорожная карта

- **V2** — загрузка фото одежды + Remove.bg + ИИ-генерация образов (GPT-4o Vision)
- **V2** — React Native приложение (iOS / Android)
- **V3** — интеграции Wildberries, Lamoda, Kaspi Mall
- **V4** — Premium подписка + партнёрские комиссии

---

*Kiyim · 2025 · Алматы, Казахстан*
