# 🤖 Настройка Telegram бота для приема оплаты

## Быстрый старт

Ваш сайт уже готов принимать заказы! Есть два способа работы:

### 1. Простой способ (работает прямо сейчас)
- Покупатель нажимает "Оплатить через Telegram"
- Открывается чат с вами (@BoomRussia_ru)
- Вы высылаете реквизиты и принимаете оплату вручную

### 2. Автоматический способ (нужен бот)
Создайте своего бота, который будет автоматически:
- Высылать реквизиты
- Принимать скриншоты чеков
- Уведомлять вас о новых заказах

---

## 🚀 Как создать Telegram бота

### Шаг 1: Создайте бота через BotFather

1. Откройте Telegram и найдите **@BotFather**
2. Отправьте команду `/newbot`
3. Придумайте имя: например `Policefrog Edit Bot`
4. Придумайте username (обязательно заканчивается на bot): например `policefrog_edit_bot`
5. **Скопируйте токен** который вам дал BotFather (выглядит как `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

### Шаг 2: Узнайте свой Telegram ID

1. Найдите в Telegram бота **@userinfobot**
2. Отправьте ему любое сообщение
3. **Скопируйте ваш ID** (это число, например `123456789`)

### Шаг 3: Установите Python

Если у вас еще нет Python:
- Windows: скачайте с python.org
- Mac: `brew install python3`
- Linux: `sudo apt install python3 python3-pip`

### Шаг 4: Создайте файл бота

Создайте файл `bot.py` и скопируйте туда этот код:

\`\`\`python
import telebot

# ЗАМЕНИТЕ НА СВОИ ДАННЫЕ!
TOKEN = 'ВАШ_ТОКЕН_ОТ_BOTFATHER'  # Получили в шаге 1
ADMIN_ID = 'ВАШ_TELEGRAM_ID'       # Получили в шаге 2

# Данные для оплаты
CARD_NUMBER = '2200701245026320'
AMOUNT = '5'

bot = telebot.TeleBot(TOKEN)

@bot.message_handler(commands=['start'])
def start_message(message):
    bot.send_message(
        message.chat.id,
        f"🐸 Привет! Я бот для заказа эдитов от Policefrog_official\\n\\n"
        f"💰 Стоимость: {AMOUNT} ₽ (скидка по открытию!)\\n"
        f"📹 Качественные эдиты для TikTok\\n\\n"
        f"Нажми /pay чтобы узнать как оплатить"
    )

@bot.message_handler(commands=['pay'])
def payment_info(message):
    bot.send_message(
        message.chat.id,
        f"💳 **Реквизиты для оплаты:**\\n\\n"
        f"🏦 Карта Т-Банк\\n"
        f"💳 \`{CARD_NUMBER}\`\\n"
        f"💰 Сумма: **{AMOUNT} ₽**\\n\\n"
        f"📸 После оплаты пришли мне скриншот чека!\\n\\n"
        f"✅ Если не понравится эдит - верну деньги",
        parse_mode='Markdown'
    )

@bot.message_handler(content_types=['photo'])
def handle_photo(message):
    username = message.from_user.username or "без username"
    first_name = message.from_user.first_name or ""
    user_id = message.from_user.id
    
    # Отправляем чек админу
    bot.send_photo(
        ADMIN_ID,
        message.photo[-1].file_id,
        caption=f"💰 **НОВАЯ ОПЛАТА!**\\n\\n"
                f"👤 От: {first_name}\\n"
                f"📱 @{username}\\n"
                f"🆔 ID: {user_id}\\n\\n"
                f"✅ Проверь чек и свяжись с клиентом!",
        parse_mode='Markdown'
    )
    
    # Подтверждаем пользователю
    bot.send_message(
        message.chat.id,
        "✅ **Чек получен!**\\n\\n"
        "🎬 Скоро с тобой свяжется создатель для обсуждения эдита.\\n\\n"
        f"📱 Telegram: @BoomRussia_ru\\n\\n"
        "⏱ Обычно отвечаю в течение часа!",
        parse_mode='Markdown'
    )

@bot.message_handler(func=lambda message: True)
def echo_all(message):
    bot.reply_to(
        message, 
        "Используй команды:\\n"
        "/start - начать\\n"
        "/pay - узнать как оплатить"
    )

print("🤖 Бот запущен и готов принимать заказы!")
bot.polling(none_stop=True)
\`\`\`

### Шаг 5: Установите библиотеку

Откройте терминал (командную строку) и выполните:

\`\`\`bash
pip install pyTelegramBotAPI
\`\`\`

### Шаг 6: Запустите бота

В терминале выполните:

\`\`\`bash
python bot.py
\`\`\`

Вы увидите сообщение: "🤖 Бот запущен и готов принимать заказы!"

### Шаг 7: Протестируйте бота

1. Найдите вашего бота в Telegram по username
2. Отправьте `/start`
3. Отправьте `/pay`
4. Отправьте любую картинку (тест чека)
5. Вы должны получить уведомление!

---

## 📱 Обновите ссылку на сайте

Откройте файл `/components/PaymentPage.tsx` и измените:

\`\`\`typescript
const handlePayViaTelegram = () => {
  // ЗАМЕНИТЕ на username ВАШЕГО БОТА:
  window.open('https://t.me/ваш_бот_username', '_blank');
  setPaymentConfirmed(true);
};
\`\`\`

---

## 🌐 Чтобы бот работал 24/7

Бот работает только пока запущен на вашем компьютере. Для постоянной работы:

### Вариант 1: Бесплатный хостинг
- **PythonAnywhere** (бесплатно): pythonanywhere.com
- **Railway** (бесплатно): railway.app
- **Replit** (бесплатно): replit.com

### Вариант 2: На своем компьютере
Просто держите программу запущенной. Можно минимизировать окно.

---

## ❓ Часто задаваемые вопросы

**Q: Бот не отвечает**
A: Проверьте, что программа запущена и токен правильный

**Q: Не получаю уведомления**
A: Проверьте что ADMIN_ID указан правильно (это ваш Telegram ID)

**Q: Можно ли принимать автоматические платежи?**
A: Да, через Telegram Payments API, но нужна регистрация в ЮKassa или другом провайдере

**Q: Как получать деньги?**
A: Пользователи переводят на вашу карту 2200701245026320 и присылают чек боту

---

## 💡 Улучшения для бота

Можно добавить:
- База данных заказов (SQLite)
- Автоматические напоминания
- Статистика заказов
- Админ-панель для управления
- Интеграция с автоматическими платежами

---

Нужна помощь? Пишите в комментариях! 🚀
