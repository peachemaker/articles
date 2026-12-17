# Articles

Приложение для работы со статьями и комментариями.

## Установка и запуск

### 1. Запуск базы данных

Из корневой папки проекта выполнить:

```bash
docker compose up -d
```

PostgreSQL будет доступен на порту `5433`.

### 2. Установка зависимостей

Из корневой папки проекта выполнить:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Настройка подключения к базе данных

Создать файл `backend/config/config.json` и указать настройки подключения:

```json
{
  "development": {
    "username": "postgres",
    "password": "postgres",
    "database": "articles_db",
    "host": "127.0.0.1",
    "port": 5433,
    "dialect": "postgres"
  }
}
```

### 4. Миграции и тестовые данные

Перейти в папку `backend`:

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 5. Запуск приложения

Вернуться в корневую папку проекта:

```bash
cd ..
npm run dev
```

Backend работает на `http://localhost:3000`.

Frontend доступен на `http://localhost:5173`.