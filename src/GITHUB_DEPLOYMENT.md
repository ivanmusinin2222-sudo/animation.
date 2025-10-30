# 📦 Подробная инструкция по публикации проекта через GitHub

## 🎯 Содержание
1. [Подготовка проекта](#подготовка-проекта)
2. [Создание репозитория на GitHub](#создание-репозитория-на-github)
3. [Загрузка проекта на GitHub](#загрузка-проекта-на-github)
4. [Публикация на Vercel (рекомендуется)](#публикация-на-vercel)
5. [Публикация на Netlify](#публикация-на-netlify)
6. [Публикация на GitHub Pages](#публикация-на-github-pages)
7. [Решение проблем](#решение-проблем)

---

## 📋 Подготовка проекта

### Шаг 1: Установите Git
Если Git еще не установлен на вашем компьютере:

**Windows:**
- Скачайте Git с официального сайта: https://git-scm.com/download/win
- Запустите установщик и следуйте инструкциям

**macOS:**
```bash
# Через Homebrew
brew install git

# Или скачайте с официального сайта
# https://git-scm.com/download/mac
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install git

# Fedora
sudo dnf install git
```

### Шаг 2: Создайте необходимые файлы

#### 2.1 Создайте файл `.gitignore`
Этот файл указывает Git, какие файлы и папки не нужно загружать в репозиторий.

Создайте файл `.gitignore` в корне проекта со следующим содержимым:

```
# Зависимости
node_modules/
.pnp
.pnp.js

# Тестирование
coverage/

# Продакшн
build/
dist/
.next/
out/

# Разное
.DS_Store
*.pem
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Логи
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Редакторы
.idea/
.vscode/
*.swp
*.swo
*~

# Системные файлы
Thumbs.db
```

#### 2.2 Создайте файл `package.json`
Этот файл необходим для работы проекта на хостинге.

Создайте файл `package.json` в корне проекта:

```json
{
  "name": "policefrog-website",
  "version": "1.0.0",
  "description": "Официальный сайт Policefrog_official с системой заказа эдитов",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.5",
    "class-variance-authority": "^0.7.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.6.3",
    "vite": "^6.0.1"
  }
}
```

#### 2.3 Создайте файл `vite.config.ts`
Конфигурация для сборки проекта.

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
```

#### 2.4 Создайте файл `tsconfig.json`
Конфигурация TypeScript.

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

#### 2.5 Создайте файл `tsconfig.node.json`

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

#### 2.6 Создайте файл `index.html`
Основной HTML файл приложения.

```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Официальный сайт Policefrog_official - Заказ эдитов за 5₽" />
    <title>Policefrog_official - Заказ Эдитов</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

#### 2.7 Создайте файл `main.tsx`
Точка входа для React приложения.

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

---

## 🚀 Создание репозитория на GitHub

### Шаг 1: Создайте аккаунт на GitHub
Если у вас еще нет аккаунта:
1. Перейдите на https://github.com
2. Нажмите "Sign up"
3. Следуйте инструкциям для создания аккаунта

### Шаг 2: Создайте новый репозиторий

1. **Войдите в GitHub** и нажмите кнопку "+" в правом верхнем углу
2. Выберите **"New repository"**
3. Заполните данные:
   - **Repository name:** `policefrog-website` (или любое другое имя)
   - **Description:** `Официальный сайт Policefrog_official с системой заказа эдитов`
   - **Public/Private:** Выберите "Public" для бесплатного хостинга
   - **НЕ** ставьте галочки "Add a README", "Add .gitignore" или "Choose a license"
4. Нажмите **"Create repository"**

### Шаг 3: Сохраните URL репозитория
GitHub покажет вам URL вида:
```
https://github.com/ваш-username/policefrog-website.git
```
Сохраните этот URL - он понадобится дальше.

---

## 📤 Загрузка проекта на GitHub

### Вариант 1: Через командную строку (рекомендуется)

#### Шаг 1: Откройте терминал
- **Windows:** Откройте "Git Bash" или "PowerShell"
- **macOS/Linux:** Откройте "Terminal"

#### Шаг 2: Перейдите в папку проекта
```bash
cd путь/к/вашему/проекту
```

Например:
```bash
cd C:/Users/YourName/Documents/policefrog-website
```

#### Шаг 3: Настройте Git (если это первый раз)
```bash
# Укажите ваше имя
git config --global user.name "Ваше Имя"

# Укажите ваш email (тот же, что на GitHub)
git config --global user.email "ваш-email@example.com"
```

#### Шаг 4: Инициализируйте Git репозиторий
```bash
git init
```

#### Шаг 5: Добавьте все файлы
```bash
git add .
```

#### Шаг 6: Создайте первый коммит
```bash
git commit -m "Первый коммит: добавлен сайт Policefrog"
```

#### Шаг 7: Добавьте ссылку на удаленный репозиторий
```bash
git remote add origin https://github.com/ваш-username/policefrog-website.git
```
⚠️ **Замените** `ваш-username` на ваш реальный username на GitHub!

#### Шаг 8: Переименуйте ветку в main
```bash
git branch -M main
```

#### Шаг 9: Загрузите код на GitHub
```bash
git push -u origin main
```

При первой загрузке GitHub может попросить вас войти:
- Введите ваш username на GitHub
- Вместо пароля используйте **Personal Access Token** (см. ниже)

#### Создание Personal Access Token:
1. Перейдите на GitHub → Settings → Developer settings
2. Выберите "Personal access tokens" → "Tokens (classic)"
3. Нажмите "Generate new token" → "Generate new token (classic)"
4. Дайте название токену, например "Policefrog Website"
5. Выберите срок действия (например, 90 дней)
6. Поставьте галочку на "repo" (это даст доступ к репозиториям)
7. Нажмите "Generate token"
8. **ВАЖНО:** Скопируйте токен и сохраните его! Вы не сможете увидеть его снова
9. Используйте этот токен вместо пароля при загрузке кода

---

### Вариант 2: Через GitHub Desktop (для новичков)

#### Шаг 1: Скачайте GitHub Desktop
- Перейдите на https://desktop.github.com/
- Скачайте и установите приложение

#### Шаг 2: Войдите в GitHub
- Откройте GitHub Desktop
- Войдите в свой аккаунт GitHub

#### Шаг 3: Добавьте проект
1. File → Add Local Repository
2. Выберите папку с вашим проектом
3. Если Git репозиторий не создан, нажмите "Create a repository"

#### Шаг 4: Создайте первый коммит
1. В левом нижнем углу введите:
   - Summary: "Первый коммит: добавлен сайт Policefrog"
   - Description (опционально): более подробное описание
2. Нажмите "Commit to main"

#### Шаг 5: Опубликуйте на GitHub
1. Нажмите "Publish repository" в верхней панели
2. Убедитесь, что галочка "Keep this code private" снята (для бесплатного хостинга)
3. Нажмите "Publish Repository"

---

## 🌐 Публикация на Vercel (рекомендуется)

**Vercel** - это лучший вариант для React приложений. Бесплатно, быстро, с автоматическими обновлениями.

### Шаг 1: Создайте аккаунт на Vercel
1. Перейдите на https://vercel.com
2. Нажмите "Sign Up"
3. Выберите "Continue with GitHub"
4. Разрешите Vercel доступ к вашему GitHub

### Шаг 2: Импортируйте проект
1. На главной странице Vercel нажмите "Add New..." → "Project"
2. Найдите репозиторий `policefrog-website` и нажмите "Import"
3. Настройте проект:

#### Framework Preset:
- Выберите **"Vite"**

#### Build Settings:
```
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

#### Environment Variables (если нужны):
Пока можно оставить пустым

### Шаг 3: Нажмите "Deploy"
Vercel автоматически:
- Установит зависимости
- Соберет проект
- Опубликует сайт

### Шаг 4: Получите ссылку
После деплоя вы получите ссылку вида:
```
https://policefrog-website.vercel.app
```

### Шаг 5: Настройте кастомный домен (опционально)
1. В настройках проекта на Vercel выберите "Domains"
2. Добавьте свой домен (если есть)
3. Следуйте инструкциям для настройки DNS

### ✨ Автоматические обновления
Теперь при каждом `git push` на GitHub, Vercel автоматически обновит сайт!

---

## 🔷 Публикация на Netlify

### Шаг 1: Создайте аккаунт
1. Перейдите на https://netlify.com
2. Нажмите "Sign up"
3. Выберите "GitHub" для входа

### Шаг 2: Добавьте новый сайт
1. Нажмите "Add new site" → "Import an existing project"
2. Выберите "Deploy with GitHub"
3. Выберите репозиторий `policefrog-website`

### Шаг 3: Настройте сборку
```
Build command: npm run build
Publish directory: dist
```

### Шаг 4: Нажмите "Deploy"
Netlify соберет и опубликует ваш сайт.

### Шаг 5: Получите ссылку
Вы получите ссылку вида:
```
https://random-name-123456.netlify.app
```

Вы можете изменить название в Settings → Domain management

---

## 📄 Публикация на GitHub Pages

### ⚠️ Важно:
GitHub Pages подходит только для статических сайтов. Для React приложений нужна дополнительная настройка.

### Шаг 1: Установите gh-pages
Добавьте в `package.json` в раздел `devDependencies`:
```json
"gh-pages": "^6.1.1"
```

И добавьте скрипты:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Также добавьте в начало `package.json`:
```json
"homepage": "https://ваш-username.github.io/policefrog-website",
```

### Шаг 2: Установите зависимости
```bash
npm install
```

### Шаг 3: Деплой
```bash
npm run deploy
```

### Шаг 4: Включите GitHub Pages
1. Перейдите в настройки репозитория на GitHub
2. Выберите "Pages" в боковом меню
3. Source: выберите "Deploy from a branch"
4. Branch: выберите "gh-pages" и папку "/ (root)"
5. Нажмите "Save"

Ваш сайт будет доступен по адресу:
```
https://ваш-username.github.io/policefrog-website
```

---

## 🔄 Как обновлять сайт

После того, как вы опубликовали сайт, вот как его обновлять:

### Через командную строку:

```bash
# 1. Сделайте изменения в коде

# 2. Добавьте изменения
git add .

# 3. Создайте коммит
git commit -m "Описание изменений"

# 4. Загрузите на GitHub
git push origin main
```

**Для Vercel/Netlify:** Сайт обновится автоматически через 1-2 минуты!

**Для GitHub Pages:** Запустите `npm run deploy`

### Через GitHub Desktop:

1. Сделайте изменения в коде
2. В GitHub Desktop вы увидите список изменений
3. Напишите описание коммита внизу
4. Нажмите "Commit to main"
5. Нажмите "Push origin" вверху

---

## 🛠️ Решение проблем

### Проблема: "Permission denied"
**Решение:**
- Убедитесь, что вы используете Personal Access Token вместо пароля
- Проверьте, что токен имеет права "repo"

### Проблема: "Failed to build"
**Решение:**
1. Убедитесь, что все файлы созданы правильно
2. Проверьте `package.json` - все зависимости указаны?
3. В логах сборки ищите конкретную ошибку

### Проблема: Сайт не открывается
**Решение:**
- Подождите 5-10 минут после первого деплоя
- Проверьте логи сборки в Vercel/Netlify
- Убедитесь, что в `index.html` правильный путь к `main.tsx`

### Проблема: "Module not found"
**Решение:**
- Проверьте импорты в файлах - правильные ли пути?
- Убедитесь, что все компоненты на своих местах
- Проверьте регистр букв в именах файлов (React vs react)

### Проблема: Белый экран после загрузки
**Решение:**
1. Откройте консоль браузера (F12)
2. Посмотрите на ошибки
3. Обычно это проблема с путями к файлам или отсутствующими зависимостями

---

## 📊 Сравнение платформ

| Платформа | Сложность | Скорость | Автообновление | Рекомендация |
|-----------|-----------|----------|----------------|--------------|
| **Vercel** | ⭐⭐ Легко | ⚡ Очень быстро | ✅ Да | ⭐⭐⭐⭐⭐ Лучший выбор |
| **Netlify** | ⭐⭐ Легко | ⚡ Быстро | ✅ Да | ⭐⭐⭐⭐ Отлично |
| **GitHub Pages** | ⭐⭐⭐ Средне | 🐌 Медленно | ❌ Нет* | ⭐⭐⭐ Хорошо |

*Требуется ручной запуск `npm run deploy`

---

## 🎉 Готово!

Теперь ваш сайт опубликован и доступен в интернете!

### Что дальше?
- Поделитесь ссылкой на сайт в своем TikTok
- Добавьте ссылку в описание профиля
- Следите за аналитикой в Vercel/Netlify

### Полезные ссылки:
- 📖 Документация Vercel: https://vercel.com/docs
- 📖 Документация Netlify: https://docs.netlify.com
- 📖 Документация GitHub Pages: https://pages.github.com

---

## 💡 Советы

1. **Всегда делайте коммиты с понятными сообщениями:**
   ```bash
   git commit -m "Добавил новую функцию X"
   git commit -m "Исправил баг в компоненте Y"
   git commit -m "Обновил дизайн страницы Z"
   ```

2. **Делайте бэкапы:**
   - GitHub автоматически хранит всю историю изменений
   - Вы всегда можете откатиться к предыдущей версии

3. **Тестируйте локально перед загрузкой:**
   ```bash
   npm run dev  # Проверьте, что все работает
   git add .
   git commit -m "Описание"
   git push
   ```

4. **Используйте ветки для экспериментов:**
   ```bash
   git checkout -b новая-функция
   # Делайте изменения
   git add .
   git commit -m "Добавил новую функцию"
   git push origin новая-функция
   ```

---

## 📞 Поддержка

Если что-то не получается:
1. Проверьте раздел "Решение проблем" выше
2. Посмотрите логи ошибок в консоли
3. Загуглите ошибку - обычно решение есть на Stack Overflow
4. Проверьте документацию платформы

Удачи с вашим сайтом! 🐸✨
