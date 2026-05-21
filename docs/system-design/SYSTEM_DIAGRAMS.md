# 📊 System Documentation - Education Platform

## 🗂️ Все диаграммы системы

### 1. **Database Schema (ER Diagram)**
```
📄 schema_er.png (332 KB)
```
**Что показывает:** Все 15 таблиц БД с полями, типами данных, Primary/Foreign Keys и связями

**Таблицы:**
- USER, PROGRAM, MODULE, GROUP
- ENROLLMENT, PROGRESS, LESSON, ATTENDANCE
- ACHIEVEMENT, USERACHIEVEMENT, USERPOINTS
- ADMISSION_REQUEST, TEACHERRECOMMENDATION, PROGRAM_TEACHER

---

### 2. **Database Relations (Graph)**
```
📄 schema_graph.png (64 KB)
```
**Что показывает:** Упрощенный граф связей между таблицами

---

### 3. **Use Cases Diagram**
```
📄 use_cases.png
```
**Что показывает:** Что могут делать разные роли:

| Роль | Действия |
|------|----------|
| **Админ** | Создавать программы, одобрять заявки, смотреть статистику |
| **Учитель** | Вести группы, выставлять прогресс, писать рекомендации |
| **Студент** | Смотреть прогресс, выполнять модули, получать достижения |
| **Гость** | Просматривать каталог программ, подавать заявку |

---

### 4. **State Machines Diagram**
```
📄 state_machines.png
```
**Что показывает:** Все возможные переходы между статусами

#### Program Status
```
draft → active → archived
```

#### Group Status
```
planned → active → { finished | canceled }
```

#### Enrollment Status
```
active → { completed | dropped }
```

#### Progress Status
```
not_started → in_progress → completed
```

#### Admission Request Status
```
new → { approved | rejected }
```

---

### 5. **Sequence Diagram - Student Registration**
```
📄 sequence_registration.png
```
**Что показывает:** Пошаговый процесс регистрации студента через заявку

**Шаги:**
1. Гость подает заявку на сайте
2. Системы сохраняет заявку в БД
3. Админ открывает список заявок
4. Админ одобряет заявку
5. Система создает пользователя
6. Система зачисляет в группу

---

### 6. **Sequence Diagram - Progress Update**
```
📄 sequence_progress.png
```
**Что показывает:** Как учитель отмечает прогресс студента

**Шаги:**
1. Учитель открывает группу
2. Видит список студентов
3. Выставляет прогресс модуля
4. Система сохраняет и проверяет достижения
5. Студент видит обновленный прогресс в кабинете

---

### 7. **API Architecture Diagram**
```
📄 api_architecture.png
```
**Что показывает:** Как компоненты системы взаимодействуют

**Архитектура:**
```
Frontend (React)
    ↓
API Gateway (FastAPI)
    ├→ Auth Service (JWT)
    ├→ User Service (CRUD)
    ├→ Program Service (CRUD)
    ├→ Progress Service (Tracking)
    └→ PostgreSQL Database
```

---

## 🎯 User Roles & Permissions Matrix

| Функция | Admin | Teacher | Student | Guest |
|---------|:-----:|:-------:|:-------:|:-----:|
| **Program** |
| Создать программу | ✓ | ✓ | ✗ | ✗ |
| Редактировать программу | ✓ | ✓ | ✗ | ✗ |
| Удалить программу | ✓ | ✗ | ✗ | ✗ |
| Просмотреть все программы | ✓ | ✓ | ✓ | ✓ |
| **Group** |
| Создать группу | ✓ | ✓ | ✗ | ✗ |
| Редактировать группу | ✓ | ✓ | ✗ | ✗ |
| Удалить группу | ✓ | ✗ | ✗ | ✗ |
| Просмотреть свои группы | ✓ | ✓ | ✓ | ✗ |
| **Student Management** |
| Зачислить студента | ✓ | ✓ | ✗ | ✗ |
| Выгнать студента | ✓ | ✓ | ✗ | ✗ |
| **Progress** |
| Выставить оценку | ✓ | ✓ | ✗ | ✗ |
| Смотреть свой прогресс | ✓ | ✓ | ✓ | ✗ |
| Смотреть прогресс других | ✓ | ✓ | ✗ | ✗ |
| **Admission Requests** |
| Просмотреть заявки | ✓ | ✗ | ✗ | ✗ |
| Одобрить заявку | ✓ | ✗ | ✗ | ✗ |
| Отклонить заявку | ✓ | ✗ | ✗ | ✗ |
| Подать заявку | ✗ | ✗ | ✗ | ✓ |
| **Statistics** |
| Смотреть дашборд | ✓ | ✓ | ✗ | ✗ |
| Экспортировать отчеты | ✓ | ✓ | ✗ | ✗ |

---

## 📱 API Endpoints Overview

### Authentication
```
POST   /api/v1/login/access-token          - Получить токен
POST   /api/v1/password-recovery/{email}   - Восстановить пароль
POST   /api/v1/reset-password               - Сбросить пароль
```

### Users
```
GET    /api/v1/users/me                    - Получить свой профиль
PUT    /api/v1/users/me                    - Обновить профиль
DELETE /api/v1/users/me                    - Удалить свой аккаунт
GET    /api/v1/users                       - Список пользователей (admin)
POST   /api/v1/users                       - Создать пользователя (admin)
GET    /api/v1/users/{id}                  - Получить пользователя
PUT    /api/v1/users/{id}                  - Обновить пользователя
DELETE /api/v1/users/{id}                  - Удалить пользователя
```

### Programs
```
GET    /api/v1/programs                    - Список всех программ
POST   /api/v1/programs                    - Создать программу
GET    /api/v1/programs/{id}               - Деталь программы
PUT    /api/v1/programs/{id}               - Обновить программу
DELETE /api/v1/programs/{id}               - Удалить программу
```

### Groups
```
GET    /api/v1/groups                      - Список групп
POST   /api/v1/groups                      - Создать группу
GET    /api/v1/groups/{id}                 - Деталь группы
PUT    /api/v1/groups/{id}                 - Обновить группу
DELETE /api/v1/groups/{id}                 - Удалить группу
GET    /api/v1/groups/{id}/students        - Студенты группы
```

### Enrollments
```
GET    /api/v1/enrollments                 - Все зачисления
POST   /api/v1/enrollments                 - Зачислить студента
GET    /api/v1/enrollments/{id}            - Деталь зачисления
PUT    /api/v1/enrollments/{id}            - Обновить статус
DELETE /api/v1/enrollments/{id}            - Удалить зачисление
```

### Progress
```
GET    /api/v1/progresses                  - Все прогрессы
POST   /api/v1/progresses                  - Создать прогресс
GET    /api/v1/progresses/{id}             - Деталь прогресса
PUT    /api/v1/progresses/{id}             - Обновить прогресс
DELETE /api/v1/progresses/{id}             - Удалить прогресс
```

### Modules
```
GET    /api/v1/modules                     - Все модули
POST   /api/v1/modules                     - Создать модуль
GET    /api/v1/modules/{id}                - Деталь модуля
PUT    /api/v1/modules/{id}                - Обновить модуль
DELETE /api/v1/modules/{id}                - Удалить модуль
```

### Lessons
```
GET    /api/v1/lessons                     - Все занятия
POST   /api/v1/lessons                     - Создать занятие
GET    /api/v1/lessons/{id}                - Деталь занятия
PUT    /api/v1/lessons/{id}                - Обновить занятие
DELETE /api/v1/lessons/{id}                - Удалить занятие
```

### Achievements
```
GET    /api/v1/achievements                - Все достижения
POST   /api/v1/achievements                - Создать достижение
GET    /api/v1/achievements/{id}           - Деталь достижения
PUT    /api/v1/achievements/{id}           - Обновить достижение
DELETE /api/v1/achievements/{id}           - Удалить достижение
GET    /api/v1/users/me/achievements       - Мои достижения
```

### Admission Requests
```
GET    /api/v1/admission-requests          - Все заявки
POST   /api/v1/admission-requests          - Подать заявку
GET    /api/v1/admission-requests/{id}     - Деталь заявки
PUT    /api/v1/admission-requests/{id}     - Обновить заявку
DELETE /api/v1/admission-requests/{id}     - Удалить заявку
POST   /api/v1/admission-requests/{id}/approve - Одобрить
```

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + Vite)                 │
│         http://localhost:5173                               │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
                         ↓
┌─────────────────────────────────────────────────────────────┐
│         Reverse Proxy (Traefik)                             │
│         http://localhost:80                                 │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│           Backend API (FastAPI + Python)                    │
│         http://localhost:8000                               │
│  - Authentication (JWT)                                     │
│  - RBAC (Role-Based Access Control)                         │
│  - CRUD Operations                                          │
│  - Business Logic                                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│            PostgreSQL Database (v18)                        │
│         localhost:5432                                      │
│  - 15 Tables                                                │
│  - Relationships & Constraints                              │
│  - Persistence Layer                                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Key Metrics

| Метрика | Значение |
|---------|----------|
| **Таблиц в БД** | 15 |
| **Полей (колонок)** | 50+ |
| **Связей между таблицами** | 20+ |
| **API Endpoints** | 50+ |
| **Роли пользователей** | 4 (Admin, Teacher, Student, Guest) |
| **Возможные статусы объектов** | 20+ |
| **Тестов** | 150 ✅ |

---

## 🚀 Technology Stack

| Слой | Технология |
|------|------------|
| **Frontend** | React 19, TypeScript, Tailwind CSS, React Router |
| **Backend** | FastAPI, Python 3.10, SQLModel ORM |
| **Database** | PostgreSQL 18, Alembic (migrations) |
| **Infrastructure** | Docker Compose, Traefik |
| **Authentication** | JWT (HS256), bcrypt/argon2 |
| **Testing** | pytest (150 tests) |

---

**Последнее обновление:** 2026-05-19  
**Версия системы:** 1.0  
**Статус:** Production Ready ✅
