# 📊 System Design Documentation

Полное описание архитектуры и дизайна Education Platform с диаграммами, документацией и визуализациями.

## 📁 Содержимое папки

### 📖 Документация (читай в первую очередь)
- **DIAGRAMS_INDEX.md** ← ⭐ **НАЧНИ С ЭТОГО** (краткий обзор всех диаграмм)
- **SYSTEM_DIAGRAMS.md** (подробное описание всех диаграмм, матрица прав, API endpoints)
- **DATABASE_SCHEMA.md** (полное описание всех таблиц с полями и типами)

### 📊 Диаграммы (PNG - 700 KB)
Готовые картинки для документации и презентаций:
- **schema_er.png** (332 KB) - ER диаграмма БД со всеми таблицами
- **schema_graph.png** (64 KB) - Граф связей между таблицами
- **use_cases.png** (38 KB) - Что могут делать разные роли
- **state_machines.png** (67 KB) - Переходы между статусами
- **sequence_registration.png** (67 KB) - Процесс регистрации студента
- **sequence_progress.png** (71 KB) - Процесс обновления прогресса
- **api_architecture.png** (64 KB) - Архитектура API и сервисов

### 🌐 Интерактивные HTML (откройте в браузере)
- **DB_SCHEMA_ER.html** - Полная интерактивная ER диаграмма
- **DB_SCHEMA_SIMPLE.html** - Граф со всеми таблицами
- **DB_SCHEMA.html** - Граф с легендой

### 📝 Исходники (для редактирования)
- **schema_er.mmd** - Mermaid исходник ER диаграммы
- **schema_graph.mmd** - Mermaid исходник графа
- **schema.mmd** - Исходная версия
- **schema.json** - JSON структура БД

### 🔧 Скрипты
- **generate_db_schema.py** - Скрипт для автоматической генерации диаграмм из БД

---

## 🚀 Как использовать

### 1️⃣ Быстрый обзор (5 минут)
```
Открой: DIAGRAMS_INDEX.md
Просмотри картинки и описания
```

### 2️⃣ Глубокое погружение (30 минут)
```
Прочитай: SYSTEM_DIAGRAMS.md
Изучи: DATABASE_SCHEMA.md
```

### 3️⃣ Для презентаций
```
Используй PNG файлы в слайдах:
1. use_cases.png (показывает функциональность)
2. schema_er.png (показывает структуру)
3. api_architecture.png (показывает архитектуру)
```

### 4️⃣ Интерактивные версии
```
Открой в браузере:
- DB_SCHEMA_ER.html (для подробного изучения БД)
- DB_SCHEMA_SIMPLE.html (для быстрого обзора)
```

---

## 📊 Что это всё описывает

### Database Schema (ER Diagram)
- **15 таблиц** (USER, PROGRAM, MODULE, GROUP, ENROLLMENT, PROGRESS и т.д.)
- **50+ полей** с описанием типов
- **20+ связей** между таблицами
- **Primary Keys** и **Foreign Keys**

### Use Cases
- **Админ:** создавать программы, одобрять заявки, смотреть статистику
- **Учитель:** вести группы, выставлять оценки, писать рекомендации
- **Студент:** учиться, смотреть прогресс, получать достижения
- **Гость:** просматривать программы, подавать заявки

### State Machines
Все переходы между статусами:
- Program: draft → active → archived
- Group: planned → active → {finished | canceled}
- Progress: not_started → in_progress → completed
- и другие...

### Sequence Diagrams
Пошаговые процессы:
- Регистрация студента через заявку
- Обновление прогресса преподавателем
- Другие ключевые сценарии

### API Architecture
- Frontend (React)
- Backend (FastAPI)
- Services (Auth, User, Program, Progress)
- Database (PostgreSQL)

---

## ✨ Автоматическое обновление

Все диаграммы генерируются **автоматически** из живой БД!

Если БД изменится, просто запусти:
```bash
cd ../../backend
uv run python ../docs/system-design/generate_db_schema.py
```

Все диаграммы обновятся! 🚀

---

## 🎯 Быстрая навигация

| Кому нужно | Смотри |
|-----------|--------|
| Менеджер / Stakeholder | DIAGRAMS_INDEX.md + use_cases.png |
| Архитектор | SYSTEM_DIAGRAMS.md + api_architecture.png |
| Разработчик Backend | DATABASE_SCHEMA.md + state_machines.png |
| Разработчик Frontend | api_architecture.png + sequence_*.png |
| Тестировщик | SYSTEM_DIAGRAMS.md (матрица прав) + sequence_*.png |
| Презентация | Все PNG файлы |

---

## 📋 Ключевые цифры

| Метрика | Значение |
|---------|----------|
| Таблиц в БД | 15 |
| Полей в БД | 50+ |
| Связей между таблицами | 20+ |
| API endpoints | 50+ |
| Пользовательские роли | 4 |
| Статусов объектов | 20+ |
| Unit тестов в проекте | 150 ✅ |

---

## 🔗 Связанные файлы в проекте

Основные документы проекта:
```
/README.md                      - Основной README проекта
/CLAUDE.md                      - Задачи для Claude Code
/SYSTEM_ARCHITECTURE.md         - Архитектура системы
/backend/                       - Backend код
/frontend/                      - Frontend код
```

---

**Создано:** 2026-05-19  
**Версия:** 1.0  
**Статус:** Production Ready ✅

Начни с **DIAGRAMS_INDEX.md** →
