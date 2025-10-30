import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface PaymentPageProps {
  onPaymentSuccess: () => void;
}

export function PaymentPage({ onPaymentSuccess }: PaymentPageProps) {
  const [copiedCard, setCopiedCard] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  
  const recipientCard = '2200701245026320';
  const amount = '5';

  const copyCardNumber = () => {
    navigator.clipboard.writeText(recipientCard);
    setCopiedCard(true);
    setTimeout(() => setCopiedCard(false), 2000);
  };

  const copyAmount = () => {
    navigator.clipboard.writeText(amount);
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  const handleReadyToPay = () => {
    setPaymentConfirmed(true);
  };

  const handleConfirmPayment = () => {
    onPaymentSuccess();
  };

  const handlePayViaTelegram = () => {
    // Открываем Telegram с предзаполненным сообщением
    const telegramUsername = 'BoomRussia_ru';
    const message = encodeURIComponent('Привет! Хочу заказать эдит за 5₽ 🎬\n\nГотов оплатить прямо сейчас!');
    window.open(`https://t.me/${telegramUsername}?text=${message}`, '_blank');
    
    // Показываем подтверждение
    setPaymentConfirmed(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fadeInUp">
        <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 p-6 rounded-2xl">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white text-2xl">Оплата</h2>
              <div className="flex items-center gap-2 text-green-400">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm">Т-Банк</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 p-4 rounded-lg mb-4">
              <p className="text-white text-sm mb-1">К оплате:</p>
              <p className="text-white text-3xl">{amount} ₽</p>
            </div>

            <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-3 mb-4">
              <p className="text-blue-200 text-sm">
                💡 Выберите удобный способ оплаты ниже
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* НОВЫЙ СПОСОБ: Оплата через Telegram */}
            <div className="bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border-3 border-cyan-400/50 rounded-xl p-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 animate-pulse" />
              
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg p-2">
                    <svg className="text-white" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white">⚡ Быстрая оплата через Telegram</h3>
                    <p className="text-cyan-200 text-xs">Самый удобный способ!</p>
                  </div>
                </div>

                <div className="bg-white/10 rounded-lg p-3 mb-3">
                  <p className="text-white/90 text-sm mb-2">
                    📱 Нажмите кнопку ниже - откроется чат со мной в Telegram
                  </p>
                  <ul className="text-white/70 text-xs space-y-1">
                    <li>✓ Вы оплачиваете удобным способом</li>
                    <li>✓ Присылаете чек</li>
                    <li>✓ Начинаем работу над эдитом!</li>
                  </ul>
                </div>

                <Button
                  onClick={handlePayViaTelegram}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-4 shadow-lg"
                >
                  <svg className="mr-2" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Оплатить через Telegram
                </Button>
              </div>
            </div>

            {/* Разделитель */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/20"></div>
              <span className="text-white/40 text-sm">или</span>
              <div className="flex-1 h-px bg-white/20"></div>
            </div>

            {/* Реквизиты для копирования */}
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-400/30 rounded-lg p-5">
              <h3 className="text-white mb-4 text-center">💳 Реквизиты для перевода</h3>
              
              <div className="space-y-4">
                {/* Номер карты */}
                <div>
                  <p className="text-white/60 text-xs mb-2">Номер карты Т-Банк:</p>
                  <div className="flex items-center gap-2">
                    <div className="text-white bg-white/10 px-4 py-3 rounded flex-1 text-center font-mono">
                      {recipientCard}
                    </div>
                    <Button
                      onClick={copyCardNumber}
                      size="sm"
                      className="bg-white/10 hover:bg-white/20 border border-white/20 h-12 px-4"
                    >
                      {copiedCard ? (
                        <svg className="text-green-400" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="text-white" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                      )}
                    </Button>
                  </div>
                  {copiedCard && (
                    <p className="text-green-400 text-xs mt-1 text-center animate-fadeIn">
                      ✓ Скопировано!
                    </p>
                  )}
                </div>

                {/* Сумма */}
                <div>
                  <p className="text-white/60 text-xs mb-2">Сумма перевода:</p>
                  <div className="flex items-center gap-2">
                    <div className="text-white text-2xl bg-white/10 px-4 py-3 rounded flex-1 text-center">
                      {amount} ₽
                    </div>
                    <Button
                      onClick={copyAmount}
                      size="sm"
                      className="bg-white/10 hover:bg-white/20 border border-white/20 h-12 px-4"
                    >
                      {copiedAmount ? (
                        <svg className="text-green-400" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="text-white" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                      )}
                    </Button>
                  </div>
                  {copiedAmount && (
                    <p className="text-green-400 text-xs mt-1 text-center animate-fadeIn">
                      ✓ Скопировано!
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Инструкции */}
            <div className="grid grid-cols-1 gap-3">
              {/* Способ 1: Мобильное приложение */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg p-2">
                    <svg className="text-white" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white mb-2">Через мобильное приложение</h3>
                    <ol className="text-white/70 text-sm space-y-1.5 list-decimal list-inside">
                      <li>Откройте приложение вашего банка</li>
                      <li>Выберите "Перевод на карту"</li>
                      <li>Вставьте номер карты: <span className="text-blue-300 font-mono">{recipientCard}</span></li>
                      <li>Укажите сумму: <span className="text-green-300">{amount} ₽</span></li>
                      <li>Подтвердите перевод</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Способ 2: Онлайн банк */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg p-2">
                    <svg className="text-white" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white mb-2">Через онлайн-банк</h3>
                    <ol className="text-white/70 text-sm space-y-1.5 list-decimal list-inside">
                      <li>Зайдите в онлайн-банк</li>
                      <li>Найдите "Платежи и переводы"</li>
                      <li>Выберите "Перевод на карту"</li>
                      <li>Введите реквизиты из формы выше</li>
                      <li>Подтвердите операцию</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            {/* Кнопки действий */}
            {!paymentConfirmed ? (
              <Button
                onClick={handleReadyToPay}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-6 shadow-lg"
              >
                <svg className="mr-2" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Оплатил самостоятельно
              </Button>
            ) : (
              <div className="space-y-3 animate-slideUp">
                <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-4">
                  <p className="text-green-200 text-sm text-center mb-2">
                    ✓ Отлично! Теперь сделайте перевод
                  </p>
                  <p className="text-green-200/70 text-xs text-center">
                    После завершения перевода нажмите кнопку ниже
                  </p>
                </div>

                <Button
                  onClick={handleConfirmPayment}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 shadow-lg"
                >
                  <svg className="mr-2" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Я оплатил
                </Button>
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-white/40 text-xs text-center">
              🔒 Безопасный перевод через ваш банк
            </p>
            <p className="text-white/40 text-xs text-center mt-2">
              Переводите только через проверенные приложения
            </p>
          </div>
        </Card>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.5s ease-out; }
        .animate-slideUp { animation: slideUp 0.5s ease-out; }
      `}</style>
    </div>
  );
}
