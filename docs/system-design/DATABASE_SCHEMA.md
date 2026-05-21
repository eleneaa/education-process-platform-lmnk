# 🗄️ Database Schema

Документация структуры базы данных Education Platform.

## 📊 Диаграммы

### Вариант 1: Граф связей (самый простой)
```mermaid
--8<-- "schema_graph.mmd"
```

### Вариант 2: ER диаграмма (подробная)
```mermaid
--8<-- "schema_er.mmd"
```

### Вариант 3: Интерактивная HTML версия
👉 Открой [DB_SCHEMA.html](DB_SCHEMA.html) в браузере для красивого интерфейса

---

## 📋 Таблицы

### 👤 USER
Пользователи системы (администраторы, учителя, студенты)

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `email` | VARCHAR(255) | Уникальный email |
| `hashed_password` | VARCHAR | Хеш пароля |
| `full_name` | VARCHAR(255) | ФИО пользователя |
| `role` | VARCHAR(7) | Роль: admin, teacher, student |
| `is_active` | BOOLEAN | Активен ли пользователь |
| `is_superuser` | BOOLEAN | Суперпользователь |
| `telegram_chat_id` | BIGINT | ID Telegram чата (опционально) |
| `created_at` | TIMESTAMP | Дата создания |

---

### 📚 PROGRAM
Образовательные программы и курсы

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `title` | VARCHAR(255) | Название программы |
| `description` | VARCHAR(255) | Описание |
| `status` | VARCHAR(9) | Статус: draft, active, archived |
| `created_by_id` | UUID | FK → USER (создатель) |
| `recommended_next_program_id` | UUID | FK → PROGRAM (рекомендуемая следующая программа) |
| `created_at` | TIMESTAMP | Дата создания |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 🎓 MODULE
Модули программы (разделы, блоки)

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `title` | VARCHAR(255) | Название модуля |
| `description` | VARCHAR(255) | Описание |
| `program_id` | UUID | FK → PROGRAM |
| `position` | INTEGER | Порядковый номер |
| `module_type` | VARCHAR(50) | Тип: theory, practice, exam |
| `content` | TEXT | Контент (опционально) |
| `created_at` | TIMESTAMP | Дата создания |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 👥 GROUP
Группы студентов для программ

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `name` | VARCHAR(255) | Название группы |
| `description` | VARCHAR(255) | Описание |
| `program_id` | UUID | FK → PROGRAM |
| `teacher_id` | UUID | FK → USER (преподаватель) |
| `status` | VARCHAR(8) | Статус: planned, active, finished, canceled |
| `start_date` | TIMESTAMP | Дата начала |
| `end_date` | TIMESTAMP | Дата окончания |
| `created_at` | TIMESTAMP | Дата создания |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 📝 ENROLLMENT
Зачисления студентов в группы

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `student_id` | UUID | FK → USER (студент) |
| `group_id` | UUID | FK → GROUP |
| `status` | VARCHAR(9) | Статус: active, completed, dropped |
| `created_at` | TIMESTAMP | Дата зачисления |

---

### 📊 PROGRESS
Прогресс студента по модулям

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `student_id` | UUID | FK → USER |
| `module_id` | UUID | FK → MODULE |
| `status` | VARCHAR(11) | not_started, in_progress, completed |
| `score` | DOUBLE PRECISION | Оценка (0-100) |
| `completed_at` | TIMESTAMP | Дата завершения |
| `created_at` | TIMESTAMP | Дата создания |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 🎯 LESSON
Отдельные занятия/уроки

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `title` | VARCHAR(255) | Название занятия |
| `description` | TEXT | Описание |
| `group_id` | UUID | FK → GROUP |
| `module_id` | UUID | FK → MODULE (опционально) |
| `scheduled_at` | TIMESTAMP | Время проведения |
| `duration_minutes` | INTEGER | Продолжительность в минутах |
| `location` | VARCHAR(255) | Место проведения |
| `series_id` | UUID | ID серии занятий |
| `created_at` | TIMESTAMP | Дата создания |

---

### 👁️ ATTENDANCE
Посещаемость занятий

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `lesson_id` | UUID | FK → LESSON |
| `student_id` | UUID | FK → USER |
| `status` | VARCHAR(50) | present, absent, late |
| `created_at` | TIMESTAMP | Дата создания |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 🏆 ACHIEVEMENT
Достижения и бейджи

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `title` | VARCHAR(255) | Название достижения |
| `description` | VARCHAR(500) | Описание |
| `points_required` | INTEGER | Требуемое количество очков |
| `icon` | VARCHAR(255) | URL иконки |
| `created_at` | TIMESTAMP | Дата создания |

---

### 🎁 USER_ACHIEVEMENT
Достижения пользователей

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → USER |
| `achievement_id` | UUID | FK → ACHIEVEMENT |
| `awarded_at` | TIMESTAMP | Дата получения |

---

### ⭐ USER_POINTS
Очки пользователей

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → USER |
| `points` | INTEGER | Количество очков |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 📋 ADMISSION_REQUEST
Заявки на зачисление

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `full_name` | VARCHAR(255) | ФИО |
| `email` | VARCHAR | Email |
| `phone_number` | VARCHAR(20) | Телефон |
| `program_interest` | VARCHAR(255) | Интересующая программа |
| `comment` | VARCHAR(255) | Дополнительный комментарий |
| `source` | VARCHAR(8) | Источник заявки |
| `status` | VARCHAR(12) | new, approved, rejected |
| `assigned_to_id` | UUID | FK → USER (назначено на) |
| `is_for_child` | BOOLEAN | Заявка для ребёнка |
| `child_name` | VARCHAR(255) | Имя ребёнка |
| `guardian_name` | VARCHAR(255) | Имя опекуна |
| `guardian_phone` | VARCHAR(20) | Телефон опекуна |
| `created_at` | TIMESTAMP | Дата создания |
| `updated_at` | TIMESTAMP | Дата обновления |

---

### 📝 TEACHER_RECOMMENDATION
Рекомендации учителя для студента

| Поле | Тип | Описание |
|------|-----|---------|
| `id` | UUID | Primary Key |
| `student_id` | UUID | FK → USER (студент) |
| `teacher_id` | UUID | FK → USER (учитель) |
| `program_id` | UUID | FK → PROGRAM |
| `comment` | VARCHAR(500) | Текст рекомендации |
| `created_at` | TIMESTAMP | Дата создания |

---

### 🔗 PROGRAM_TEACHER
Учителя программы (many-to-many)

| Поле | Тип | Описание |
|------|-----|---------|
| `program_id` | UUID | PK, FK → PROGRAM |
| `teacher_id` | UUID | PK, FK → USER |

---

## 🔄 Основные связи

```
USER (1) ──→ (N) PROGRAM (создаёт)
USER (1) ──→ (N) GROUP (преподаёт)
USER (1) ──→ (N) ENROLLMENT (зачисляется)
USER (1) ──→ (N) PROGRESS (прогресс по модулям)
USER (1) ──→ (N) ACHIEVEMENT (получает)
USER (1) ──→ (N) ADMISSION_REQUEST (назначается)

PROGRAM (1) ──→ (N) MODULE (содержит)
PROGRAM (1) ──→ (N) GROUP (разделяется на)

MODULE (1) ──→ (N) PROGRESS (отслеживается)
MODULE (1) ──→ (N) LESSON (содержит)

GROUP (1) ──→ (N) ENROLLMENT (включает)
GROUP (1) ──→ (N) LESSON (проводит)

LESSON (1) ──→ (N) ATTENDANCE (отмечается)

ACHIEVEMENT (1) ──→ (N) USER_ACHIEVEMENT (присваивается)
```

---

## 🔧 Статусы

### PROGRAM.status
- `draft` — черновик
- `active` — активна
- `archived` — архивирована

### GROUP.status
- `planned` — планируется
- `active` — активна
- `finished` — завершена
- `canceled` — отменена

### ENROLLMENT.status
- `active` — активно
- `completed` — завершено
- `dropped` — выбыл

### PROGRESS.status
- `not_started` — не начинал
- `in_progress` — в процессе
- `completed` — завершено

### ADMISSION_REQUEST.status
- `new` — новая
- `approved` — одобрена
- `rejected` — отклонена

---

## 📥 Экспорт и использование

### Для просмотра в VS Code:
1. Установи расширение "Markdown Preview Mermaid Support"
2. Открой файл `schema_graph.mmd` или `schema_er.mmd`

### Для использования на GitHub:
Просто добавь в README.md:
```markdown
```mermaid
@include(schema_graph.mmd)
```
```

### Для экспорта в PNG/SVG:
```bash
npm install -g @mermaid-js/mermaid-cli
mmdc -i schema_graph.mmd -o schema.png
```

### Для программной обработки:
Используй `schema.json` в своём коде:
```python
import json
with open('schema.json') as f:
    schema = json.load(f)
```

---

**Последнее обновление:** 2026-05-19  
**Таблиц:** 15  
**Колонок:** 50+  
**Связей:** 20+
