import { Card } from './ui/card';
import { Button } from './ui/button';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function TelegramBotInstructions() {
  const [copied, setCopied] = useState(false);

  const botCode = `import telebot
import time

# Создайте бота через @BotFather и вставьте токен
TOKEN = 'ВАШ_ТОКЕН_БОТА'
bot = telebot.TeleBot(TOKEN)

# Ваш Telegram ID (получите его от @userinfobot)
ADMIN_ID = 'ВАШ_TELEGRAM_ID'

# Данные для оплаты
CARD_NUMBER = '2200701245026320'
AMOUNT = '5'

@bot.message_handler(commands=['start'])
def start_message(message):
    bot.send_message(
        message.chat.id,
        f"🐸 Привет! Я бот для заказа эдитов от Policefrog_official\\n\\n"
        f"💰 Стоимость: {AMOUNT} ₽\\n\\n"
        f"Нажми /pay чтобы узнать как оплатить"
    )

@bot.message_handler(commands=['pay'])
def payment_info(message):
    bot.send_message(
        message.chat.id,
        f"💳 **Реквизиты для оплаты:**\\n\\n"
        f"Карта Т-Банк: \`{CARD_NUMBER}\`\\n"
        f"Сумма: **{AMOUNT} ₽**\\n\\n"
        f"После оплаты пришли скриншот чека!",
        parse_mode='Markdown'
    )

@bot.message_handler(content_types=['photo'])
def handle_photo(message):
    username = message.from_user.username or "без username"
    user_id = message.from_user.id
    
    # Отправляем админу
    bot.send_photo(
        ADMIN_ID,
        message.photo[-1].file_id,
        caption=f"💰 Новая оплата!\\n\\n"
                f"От: @{username} (ID: {user_id})\\n\\n"
                f"Проверь чек и свяжись с клиентом!"
    )
    
    # Отправляем пользователю
    bot.send_message(
        message.chat.id,
        "✅ Чек получен! Скоро с тобой свяжутся для обсуждения эдита.\\n\\n"
        "Мой создатель: @BoomRussia_ru"
    )

@bot.message_handler(func=lambda message: True)
def echo_all(message):
    bot.reply_to(message, "Используй /start для начала или /pay для оплаты")

print("Бот запущен!")
bot.polling(none_stop=True)`;

  const copyCode = () => {
    navigator.clipboard.writeText(botCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="bg-white/5 border border-white/10 p-6 rounded-xl">
      <h3 className="text-white text-xl mb-4">🤖 Как создать своего Telegram бота для оплаты</h3>
      
      <div className="space-y-4 text-white/80 text-sm">
        <div>
          <h4 className="text-white mb-2">Шаг 1: Создайте бота</h4>
          <ol className="list-decimal list-inside space-y-1 text-white/70">
            <li>Напишите @BotFather в Telegram</li>
            <li>Отправьте команду /newbot</li>
            <li>Придумайте имя для бота (например: "Policefrog Edit Bot")</li>
            <li>Придумайте username (должен заканчиваться на bot)</li>
            <li>Скопируйте токен бота</li>
          </ol>
        </div>

        <div>
          <h4 className="text-white mb-2">Шаг 2: Узнайте свой Telegram ID</h4>
          <ol className="list-decimal list-inside space-y-1 text-white/70">
            <li>Напишите @userinfobot в Telegram</li>
            <li>Скопируйте ваш ID</li>
          </ol>
        </div>

        <div>
          <h4 className="text-white mb-2">Шаг 3: Запустите бота</h4>
          <p className="text-white/70 mb-2">
            Скопируйте код ниже и запустите на своем компьютере или сервере:
          </p>
          
          <div className="relative">
            <pre className="bg-black/30 p-4 rounded overflow-x-auto text-xs border border-white/10">
              <code>{botCode}</code>
            </pre>
            <Button
              onClick={copyCode}
              size="sm"
              className="absolute top-2 right-2 bg-white/10 hover:bg-white/20"
            >
              {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
            </Button>
          </div>
        </div>

        <div>
          <h4 className="text-white mb-2">Шаг 4: Установите библиотеку</h4>
          <pre className="bg-black/30 p-3 rounded text-xs border border-white/10">
            pip install pyTelegramBotAPI
          </pre>
        </div>

        <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-3">
          <p className="text-blue-200 text-xs">
            💡 <strong>Совет:</strong> Для постоянной работы бота используйте хостинг (Heroku, Railway, или VPS)
          </p>
        </div>

        <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-3">
          <p className="text-green-200 text-xs">
            ✅ После запуска бот будет автоматически принимать заказы и присылать вам скриншоты чеков!
          </p>
        </div>
      </div>
    </Card>
  );
}
