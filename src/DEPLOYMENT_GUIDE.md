# 📦 Инструкция по публикации проекта Policefrog_official

Этот гид поможет вам опубликовать ваш сайт через GitHub и сделать его доступным в интернете.

## 📋 Содержание

1. [Подготовка проекта](#1-подготовка-проекта)
2. [Создание репозитория на GitHub](#2-создание-репозитория-на-github)
3. [Загрузка проекта на GitHub](#3-загрузка-проекта-на-github)
4. [Публикация сайта](#4-публикация-сайта)
   - [Вариант А: Vercel (Рекомендуется)](#вариант-а-vercel-рекомендуется)
   - [Вариант Б: Netlify](#вариант-б-netlify)
   - [Вариант В: GitHub Pages](#вариант-в-github-pages)

---

## 1. Подготовка проекта

### Шаг 1.1: Создайте необходимые файлы конфигурации

Создайте файл `package.json` в корне проекта:

```json
{
  "name": "policefrog-official",
  "version": "1.0.0",
  "description": "Официальный сайт TikTok канала Policefrog_official",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "motion": "^11.11.17",
    "lucide-react": "latest",
    "sonner": "^2.0.3",
    "react-hook-form": "^7.55.0",
    "@radix-ui/react-dialog": "latest",
    "@radix-ui/react-label": "latest",
    "@radix-ui/react-slot": "latest"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.6.3"
  }
}
```

### Шаг 1.2: Создайте файл `vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
```

### Шаг 1.3: Создайте файл `index.html`

```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Официальный сайт TikTok канала Policefrog_official - заказ эдитов за 5 рублей" />
    <title>Policefrog Official - TikTok Channel</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

### Шаг 1.4: Создайте файл `main.tsx`

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Шаг 1.5: Создайте файл `.gitignore`

```
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
dist/
build/

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Vercel
.vercel
```

---

## 2. Создание репозитория на GitHub

### Шаг 2.1: Регистрация на GitHub (если еще нет аккаунта)

1. Перейдите на [github.com](https://github.com)
2. Нажмите **Sign up** (Регистрация)
3. Введите:
   - Email: `ivanmusinin2222@gmail.com` (или другой)
   - Пароль
   - Имя пользователя (например, `policefrog-official`)
4. Подтвердите email

### Шаг 2.2: Создание нового репозитория

1. Войдите в свой аккаунт GitHub
2. Нажмите кнопку **+** в правом верхнем углу → **New repository**
3. Заполните данные:
   - **Repository name**: `policefrog-official-website`
   - **Description**: `Официальный сайт TikTok канала Policefrog_official`
   - **Public** (публичный) или **Private** (приватный) - выберите на свое усмотрение
   - ❌ НЕ ставьте галочки на "Add a README file", "Add .gitignore", "Choose a license"
4. Нажмите **Create repository**

---

## 3. Загрузка проекта на GitHub

### Вариант А: Через GitHub Desktop (Простой способ)

#### Шаг 3.1: Установите GitHub Desktop

1. Скачайте [GitHub Desktop](https://desktop.github.com/)
2. Установите программу
3. Войдите в свой аккаунт GitHub

#### Шаг 3.2: Добавьте проект

1. В GitHub Desktop: **File** → **Add Local Repository**
2. Выберите папку с вашим проектом
3. Если появится ошибка "This directory does not appear to be a Git repository":
   - Нажмите **Create a repository**
   - Убедитесь, что путь правильный
   - Нажмите **Create Repository**

#### Шаг 3.3: Опубликуйте на GitHub

1. Нажмите **Publish repository** в верхней панели
2. Выберите имя репозитория: `policefrog-official-website`
3. Снимите галочку с "Keep this code private" если хотите публичный репозиторий
4. Нажмите **Publish repository**

### Вариант Б: Через командную строку (Для продвинутых)

#### Шаг 3.1: Установите Git

- **Windows**: Скачайте с [git-scm.com](https://git-scm.com/download/win)
- **Mac**: Откройте Terminal и введите `git --version` (установится автоматически)
- **Linux**: `sudo apt-get install git`

#### Шаг 3.2: Настройте Git

Откройте командную строку (Terminal/CMD) и введите:

```bash
git config --global user.name "Ваше Имя"
git config --global user.email "ivanmusinin2222@gmail.com"
```

#### Шаг 3.3: Загрузите проект

```bash
# Перейдите в папку с проектом
cd путь/к/вашему/проекту

# Инициализируйте Git репозиторий
git init

# Добавьте все файлы
git add .

# Создайте первый коммит
git commit -m "Initial commit: Policefrog Official Website"

# Добавьте удаленный репозиторий (замените USERNAME на ваш username)
git remote add origin https://github.com/USERNAME/policefrog-official-website.git

# Отправьте код на GitHub
git branch -M main
git push -u origin main
```

При запросе введите:
- **Username**: Ваш GitHub username
- **Password**: Ваш GitHub пароль или [Personal Access Token](https://github.com/settings/tokens)

---

## 4. Публикация сайта

Теперь выберите один из способов хостинга:

---

## Вариант А: Vercel (Рекомендуется) ⭐

**Преимущества:**
- ✅ Бесплатно
- ✅ Автоматические обновления при каждом коммите
- ✅ Быстрый хостинг
- ✅ Поддержка React из коробки
- ✅ SSL сертификат (HTTPS)

### Шаг A.1: Регистрация на Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Нажмите **Sign Up**
3. Выберите **Continue with GitHub**
4. Авторизуйте Vercel для доступа к GitHub

### Шаг A.2: Импорт проекта

1. На главной странице Vercel нажмите **Add New** → **Project**
2. Найдите репозиторий `policefrog-official-website`
3. Нажмите **Import**

### Шаг A.3: Настройка проекта

1. **Project Name**: оставьте как есть или измените
2. **Framework Preset**: Выберите **Vite**
3. **Root Directory**: `./` (по умолчанию)
4. **Build Command**: `npm run build` (по умолчанию)
5. **Output Directory**: `dist` (по умолчанию)
6. Нажмите **Deploy**

### Шаг A.4: Готово! 🎉

Через 1-2 минуты ваш сайт будет опубликован!

Вы получите ссылку вида: `https://policefrog-official-website.vercel.app`

### Шаг A.5: Автоматические обновления

Теперь каждый раз, когда вы:
1. Измените код локально
2. Закоммитите изменения (`git commit`)
3. Отправите на GitHub (`git push`)

Vercel автоматически пересоберет и обновит ваш сайт!

### Бонус: Подключение своего домена

1. В Vercel перейдите в Settings → Domains
2. Нажмите **Add Domain**
3. Введите ваш домен (например, `policefrog.ru`)
4. Следуйте инструкциям для настройки DNS

---

## Вариант Б: Netlify

**Преимущества:**
- ✅ Бесплатно
- ✅ Автоматические обновления
- ✅ SSL сертификат (HTTPS)

### Шаг B.1: Регистрация на Netlify

1. Перейдите на [netlify.com](https://netlify.com)
2. Нажмите **Sign up**
3. Выберите **GitHub** для входа

### Шаг B.2: Импорт проекта

1. Нажмите **Add new site** → **Import an existing project**
2. Выберите **Deploy with GitHub**
3. Найдите репозиторий `policefrog-official-website`
4. Нажмите на него

### Шаг B.3: Настройка билда

1. **Branch to deploy**: `main`
2. **Build command**: `npm run build`
3. **Publish directory**: `dist`
4. Нажмите **Deploy site**

### Шаг B.4: Готово! 🎉

Ваш сайт будет доступен по ссылке вида: `https://random-name-12345.netlify.app`

Вы можете изменить имя в **Site settings** → **Change site name**

---

## Вариант В: GitHub Pages

**Преимущества:**
- ✅ Бесплатно
- ✅ Интеграция с GitHub

**Недостатки:**
- ⚠️ Требует ручной настройки для React приложений
- ⚠️ Не автоматические деплои

### Шаг C.1: Установите gh-pages

Добавьте в `package.json` в секцию `"scripts"`:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Добавьте в `package.json` в корень:

```json
"homepage": "https://ВАШ-USERNAME.github.io/policefrog-official-website"
```

### Шаг C.2: Установите пакет gh-pages

```bash
npm install --save-dev gh-pages
```

### Шаг C.3: Обновите vite.config.ts

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/policefrog-official-website/',
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
```

### Шаг C.4: Деплой

```bash
npm run deploy
```

### Шаг C.5: Настройка GitHub Pages

1. Перейдите в репозиторий на GitHub
2. **Settings** → **Pages**
3. **Source**: Выберите **gh-pages** branch
4. Нажмите **Save**

Сайт будет доступен по адресу: `https://ВАШ-USERNAME.github.io/policefrog-official-website`

---

## 🔄 Обновление сайта

### Для Vercel/Netlify:

```bash
# 1. Внесите изменения в код
# 2. Сохраните файлы
# 3. Откройте терминал в папке проекта

git add .
git commit -m "Описание изменений"
git push

# Сайт обновится автоматически через 1-2 минуты!
```

### Для GitHub Pages:

```bash
npm run deploy
```

---

## 📝 Полезные команды Git

```bash
# Проверить статус файлов
git status

# Добавить все измененные файлы
git add .

# Создать коммит
git commit -m "Описание изменений"

# Отправить изменения на GitHub
git push

# Получить последние изменения
git pull

# Посмотреть историю коммитов
git log
```

---

## 🐛 Решение проблем

### Проблема 1: "Permission denied"

**Решение:** Создайте Personal Access Token:
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Выберите `repo` scope
4. Используйте токен вместо пароля

### Проблема 2: Сайт показывает пустую страницу

**Решение:**
1. Проверьте консоль браузера (F12)
2. Убедитесь, что `base` в `vite.config.ts` настроен правильно
3. Проверьте, что все пути к файлам относительные

### Проблема 3: "Failed to deploy"

**Решение:**
1. Проверьте, что `package.json` содержит все зависимости
2. Попробуйте билд локально: `npm run build`
3. Проверьте логи деплоя на платформе хостинга

### Проблема 4: Изменения не появляются на сайте

**Решение:**
1. Очистите кэш браузера (Ctrl + Shift + R или Cmd + Shift + R)
2. Проверьте, что изменения попали на GitHub: `git push`
3. Проверьте статус деплоя на платформе

---

## 🎯 Рекомендации

1. **Используйте Vercel** - самый простой и быстрый способ
2. **Делайте коммиты часто** - с понятными описаниями
3. **Проверяйте сайт после каждого деплоя** - убедитесь что все работает
4. **Храните учетные данные в безопасности** - не публикуйте пароли в коде

---

## 📞 Поддержка

Если возникли проблемы:

1. Проверьте логи в консоли деплоя
2. Прочитайте документацию:
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com)
   - [GitHub Pages Docs](https://docs.github.com/pages)
3. Проверьте GitHub Issues вашего проекта

---

## ✅ Чеклист публикации

- [ ] Создал все файлы конфигурации (`package.json`, `vite.config.ts`, `index.html`, `main.tsx`)
- [ ] Создал `.gitignore`
- [ ] Зарегистрировался на GitHub
- [ ] Создал репозиторий на GitHub
- [ ] Загрузил код на GitHub
- [ ] Выбрал платформу хостинга (Vercel/Netlify/GitHub Pages)
- [ ] Опубликовал сайт
- [ ] Проверил, что сайт работает
- [ ] Настроил автоматические обновления
- [ ] Поделился ссылкой на сайт! 🎉

---

**Удачи с публикацией! 🐸✨**
