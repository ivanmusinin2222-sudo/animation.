import { Card } from './ui/card';
import { Button } from './ui/button';

interface SuccessPageProps {
  onBackToHome?: () => void;
}

export function SuccessPage({ onBackToHome }: SuccessPageProps) {
  const telegramUsername = '@BoomRussia_ru';

  const openTelegram = () => {
    window.open(`https://t.me/BoomRussia_ru`, '_blank');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fadeIn">
        <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 p-8 rounded-2xl text-center">
          <div className="mb-6 flex justify-center animate-scaleIn">
            <div className="relative">
              <svg className="text-green-400 w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="absolute inset-0 bg-green-400/30 rounded-full animate-ping" />
            </div>
          </div>

          <h1 className="text-white text-3xl mb-3 animate-slideUp">
            Оплата успешна!
          </h1>

          <p className="text-white/80 mb-6 animate-slideUp" style={{ animationDelay: '0.1s' }}>
            Спасибо за заказ эдита! 🎬
          </p>

          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/30 rounded-xl p-6 mb-6 animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-center gap-2 mb-3">
              <svg className="text-blue-400" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <h2 className="text-white text-xl">Свяжитесь со мной в Telegram</h2>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4 mb-4">
              <p className="text-white/60 text-sm mb-2">Мой Telegram:</p>
              <p className="text-blue-300 text-2xl">{telegramUsername}</p>
            </div>

            <Button
              onClick={openTelegram}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-4"
            >
              <svg className="mr-2" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              Открыть Telegram
            </Button>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-lg p-4 animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-white mb-2">Что дальше?</h3>
            <ul className="text-white/70 text-sm space-y-2 text-left">
              <li>✅ Напишите мне в Telegram</li>
              <li>✅ Обсудим детали вашего эдита</li>
              <li>✅ Получите готовый эдит</li>
              <li>✅ Если не понравится - верну деньги</li>
            </ul>
          </div>

          <div className="mt-6 space-y-3 animate-slideUp" style={{ animationDelay: '0.4s' }}>
            {onBackToHome && (
              <Button
                onClick={onBackToHome}
                variant="outline"
                className="w-full bg-white/5 border-white/20 text-white hover:bg-white/10"
              >
                <svg className="mr-2" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Вернуться на главную
              </Button>
            )}
            <p className="text-white/40 text-xs">
              Спасибо за доверие! 🐸💜
            </p>
          </div>
        </Card>
      </div>

      {/* Конфетти эффект */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 rounded-full animate-confetti"
            style={{
              left: `${Math.random() * 100}%`,
              top: '-20px',
              backgroundColor: ['#ec4899', '#a855f7', '#06b6d4', '#10b981', '#f59e0b'][Math.floor(Math.random() * 5)],
              animationDelay: `${Math.random() * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(100vh) rotate(360deg); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.2s both; }
        .animate-slideUp { animation: slideUp 0.5s ease-out both; }
        .animate-confetti { animation: confetti linear; }
      `}</style>
    </div>
  );
}
