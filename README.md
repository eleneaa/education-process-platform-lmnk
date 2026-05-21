# 🎓 Education Process Platform

[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-blue?logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.128-00a651?logo=fastapi)](https://fastapi.tiangolo.com/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev/)
[![PostgreSQL 18](https://img.shields.io/badge/PostgreSQL-18-336791?logo=postgresql)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)](https://www.docker.com/)
[![Tests](https://img.shields.io/badge/Tests-150✅-brightgreen)](./docs/system-design/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

> 📚 **Веб-платформа управления и мониторинга образовательного процесса** для учреждений дополнительного профессионального образования (ДПО) и дополнительного образования (ДО)

## 🚀 Быстрый старт

### Требования
- Docker & Docker Compose
- Git

### Запуск проекта

```bash
# 1. Клонируй репозиторий
git clone https://github.com/yourusername/education-process-platform.git
cd education-process-platform

# 2. Запусти приложение
docker compose up --build

# 3. Открой в браузере
# Frontend:  http://localhost:5173
# Backend:   http://localhost:8000
# API Docs:  http://localhost:8000/docs
```

**Test Credentials:**
```
Email:    admin@example.com
Password: changethis
```

---

## 📊 Документация и Диаграммы

### 🗂️ [System Design Documentation](./docs/system-design/)

Полное описание архитектуры с диаграммами:

| Документ | Описание | Время |
|----------|---------|-------|
| [README](./docs/system-design/README.md) | Быстрый старт | 2 мин |
| [DIAGRAMS_INDEX.md](./docs/system-design/DIAGRAMS_INDEX.md) | 7 диаграмм с описаниями | 5 мин |
| [SYSTEM_DIAGRAMS.md](./docs/system-design/SYSTEM_DIAGRAMS.md) | Полное описание + API endpoints | 30 мин |
| [DATABASE_SCHEMA.md](./docs/system-design/DATABASE_SCHEMA.md) | Все таблицы БД | Справка |

### 📊 Диаграммы

```
📈 ER Diagram            → schema_er.png        (все 15 таблиц)
📊 Use Cases             → use_cases.png        (функции ролей)
🔄 State Machines        → state_machines.png   (переходы статусов)
📋 Sequence Diagrams     → sequence_*.png       (ключевые процессы)
🏗️ API Architecture      → api_architecture.png (система компонентов)
```

---

## 💻 Стек технологий

### Frontend
- **React 19** — UI framework
- **TypeScript 5.4** — Type safety
- **Vite 5.2** — Build tool
- **Tailwind CSS 4.0** — Styling
- **React Router 6.22** — Navigation
- **TanStack Router** — Advanced routing

### Backend
- **FastAPI 0.128** — Web framework
- **Python 3.10** — Language
- **SQLModel** — ORM
- **Pydantic** — Data validation
- **JWT (HS256)** — Authentication
- **bcrypt/argon2** — Password hashing

### Infrastructure
- **PostgreSQL 18** — Database
- **Docker Compose** — Containerization
- **Traefik 3.6** — Reverse proxy
- **Alembic** — Database migrations
- **pytest** — Testing

---

## ✨ Основные возможности

### 👤 Для администраторов
- 📊 **Дашборд** — сводная статистика (активные программы, группы, студенты)
- 👥 **Управление пользователями** — CRUD пользователей, фильтрация по роли
- 📋 **Прием заявок** — просмотр, одобрение, отклонение заявок
- 📈 **Отчеты** — экспорт CSV/Excel с данными о прогрессе

### 👨‍🏫 Для преподавателей
- 📚 **Управление группами** — создание и ведение групп
- 📊 **Отметка прогресса** — изменение статуса модулей студентов
- 📝 **Рекомендации** — написание персональных рекомендаций
- 📅 **Календарь занятий** — создание и управление уроками

### 👨‍🎓 Для студентов
- 📖 **Личный кабинет** — просмотр программ и прогресса
- 📊 **Мониторинг** — отслеживание прогресса по модулям
- 🏆 **Достижения** — сбор бейджей и очков
- 📅 **Расписание** — просмотр предстоящих занятий

### 🌐 Для гостей
- 📚 **Каталог программ** — просмотр доступных программ
- 📋 **Подача заявки** — регистрация в системе

---

## 🗄️ База данных

**15 таблиц** с полной документацией:

```
User Management:        USER, USERACHIEVEMENT, USERPOINTS
Educational Content:    PROGRAM, MODULE, GROUP, LESSON
Learning Progress:      ENROLLMENT, PROGRESS, ATTENDANCE
Administration:         ADMISSIONREQUEST, TEACHERRECOMMENDATION, PROGRAM_TEACHER
Gamification:          ACHIEVEMENT
```

📖 **[Полная документация БД](./docs/system-design/DATABASE_SCHEMA.md)**

---

## 🔒 Безопасность

- ✅ **RBAC** (Role-Based Access Control) — контроль доступа по ролям
- ✅ **JWT Authentication** — токен-базированная аутентификация
- ✅ **Password Hashing** — bcrypt/argon2 хеширование
- ✅ **SQL Injection Prevention** — использование ORM и параметризованных запросов
- ✅ **CORS Protection** — контроль кроссдоменных запросов

---

## 📈 API

### REST API
- **Base URL:** `http://localhost:8000/api/v1`
- **Documentation:** `http://localhost:8000/docs` (Swagger)
- **ReDoc:** `http://localhost:8000/redoc`

### Основные endpoints:

```bash
# Authentication
POST   /login/access-token              Login
POST   /password-recovery/{email}       Password recovery

# Users
GET    /users/me                        Get profile
PUT    /users/me                        Update profile
GET    /users                           List users (admin)
POST   /users                           Create user (admin)

# Programs
GET    /programs                        List programs
POST   /programs                        Create program
GET    /programs/{id}                   Get program
PUT    /programs/{id}                   Update program
DELETE /programs/{id}                   Delete program

# Groups
GET    /groups                          List groups
POST   /groups                          Create group
GET    /groups/{id}                     Get group
GET    /groups/{id}/students            Get group students

# Progress
GET    /progresses                      List progress
POST   /progresses                      Create progress
PUT    /progresses/{id}                 Update progress

# And more... (50+ endpoints)
```

📖 **[Полный список API endpoints](./docs/system-design/SYSTEM_DIAGRAMS.md)**

---

## 🧪 Тестирование

### Запуск тестов

```bash
# Все тесты
cd backend
uv run pytest tests -v

# С coverage
uv run pytest tests --cov=app --cov-report=html

# Конкретный файл
uv run pytest tests/api/routes/test_users.py -v
```

### Результаты
✅ **150 тестов** — все проходят  
✅ **API Tests** — все endpoints покрыты  
✅ **CRUD Tests** — все операции протестированы  
✅ **Integration Tests** — конец-в-конец сценарии  

---

## 🏗️ Архитектура

```
┌─────────────────────────────────────────────┐
│   Frontend (React + Vite + TypeScript)      │
│   http://localhost:5173                     │
└────────────────┬────────────────────────────┘
                 │ HTTP/REST
                 ↓
┌─────────────────────────────────────────────┐
│   Traefik Reverse Proxy                     │
│   http://localhost:80                       │
└────────────────┬────────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────────┐
│   Backend API (FastAPI + Python)            │
│   http://localhost:8000                     │
│   • Authentication (JWT)                    │
│   • RBAC                                    │
│   • Business Logic                          │
│   • CRUD Operations                         │
└────────────────┬────────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────────┐
│   PostgreSQL Database                       │
│   localhost:5432                            │
│   • 15 Tables                               │
│   • Relationships & Constraints             │
│   • Migrations (Alembic)                    │
└─────────────────────────────────────────────┘
```

---

## 📊 Статистика проекта

| Метрика | Значение |
|---------|----------|
| **Таблиц БД** | 15 |
| **API endpoints** | 50+ |
| **Тестов** | 150 ✅ |
| **Пользовательские роли** | 4 (Admin, Teacher, Student, Guest) |
| **Статусов объектов** | 20+ |
| **Файлы диаграмм** | 7 PNG + документация |

---

## 🚦 Статус проекта

| Компонент | Статус |
|-----------|--------|
| Backend API | ✅ Production Ready |
| Frontend UI | ✅ Production Ready |
| Database | ✅ Production Ready |
| Tests | ✅ 150/150 Passing |
| Documentation | ✅ Complete |
| Deployment | ✅ Docker Ready |

---

## 📁 Структура проекта

```
education-process-platform/
├── 📚 docs/
│   └── system-design/          ← Все диаграммы и документация
│       ├── README.md
│       ├── DIAGRAMS_INDEX.md
│       ├── SYSTEM_DIAGRAMS.md
│       ├── DATABASE_SCHEMA.md
│       └── *.png (7 диаграмм)
│
├── 🎨 frontend/                ← React приложение
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── styles/
│   └── package.json
│
├── 🔧 backend/                 ← FastAPI приложение
│   ├── app/
│   │   ├── api/routes/
│   │   ├── models/
│   │   ├── crud/
│   │   ├── core/
│   │   └── main.py
│   ├── tests/
│   ├── alembic/
│   └── pyproject.toml
│
├── 🐳 docker-compose.yml       ← Docker конфиг
├── README.md                   ← Этот файл
├── CLAUDE.md                   ← Спецификация
└── LICENSE
```

---

## 🛠️ Разработка

### Backend

```bash
cd backend

# Установка зависимостей
uv sync

# Миграции БД
uv run alembic upgrade head

# Запуск сервера
uv run fastapi run

# Тесты
uv run pytest

# Линтинг
uv run ruff check .
uv run mypy .
```

### Frontend

```bash
cd frontend

# Установка зависимостей
npm install

# Разработка
npm run dev

# Сборка
npm run build

# Тесты
npm run test
```

---

## 📖 Документация

### Для разработчиков
- [System Design](./docs/system-design/) — Архитектура и диаграммы
- [Database Schema](./docs/system-design/DATABASE_SCHEMA.md) — Структура БД
- [API Reference](./docs/system-design/SYSTEM_DIAGRAMS.md) — Все endpoints
- [CLAUDE.md](./CLAUDE.md) — Спецификация проекта

### Интерактивные ресурсы
- **Swagger UI:** `http://localhost:8000/docs`
- **ReDoc:** `http://localhost:8000/redoc`
- **Database Diagrams:** `docs/system-design/DB_SCHEMA_ER.html`

---

## 🤝 Вклад

Чтобы внести вклад:

1. Fork репозиторий
2. Создай ветку (`git checkout -b feature/amazing-feature`)
3. Сделай коммиты (`git commit -m 'Add amazing feature'`)
4. Push в ветку (`git push origin feature/amazing-feature`)
5. Открой Pull Request

### Правила кода
- ✅ Следуй [PEP 8](https://pep8.org/) для Python
- ✅ Используй TypeScript для Frontend
- ✅ Пиши тесты для новой функциональности
- ✅ Обновляй документацию

---

## 📝 Лицензия

Этот проект лицензирован под MIT License — смотри [LICENSE](LICENSE)

---

## 📞 Контакты

**Автор:** Елена Алина  
**Email:** eleneaalina@gmail.com  
**Repository:** [github.com/yourusername/education-process-platform](https://github.com/yourusername/education-process-platform)

---

## 🙏 Спасибо

Спасибо за использование Education Process Platform!

Если нашел баг или есть идеи для улучшения — открой [Issue](https://github.com/yourusername/education-process-platform/issues) или напиши в [Discussions](https://github.com/yourusername/education-process-platform/discussions)

---

<div align="center">

**Сделано с ❤️ для образования**

[⭐ Star us on GitHub](https://github.com/yourusername/education-process-platform) | [📚 Read Documentation](./docs/system-design/) | [🚀 Get Started](#-быстрый-старт)

</div>
