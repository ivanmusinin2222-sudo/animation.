import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface MainPageProps {
  onNavigateToPayment: () => void;
  onNavigateToAdmin: () => void;
}

interface News {
  id: string;
  title: string;
  content: string;
  date: string;
}

export function MainPage({ onNavigateToPayment, onNavigateToAdmin }: MainPageProps) {
  const [showAvatar, setShowAvatar] = useState(false);
  const [showUsername, setShowUsername] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => {
    // Анимация появления аватарки через 1.5 секунд
    const avatarTimer = setTimeout(() => {
      setShowAvatar(true);
    }, 1500);

    // Текст появляется через 1 секунду после аватарки
    const usernameTimer = setTimeout(() => {
      setShowUsername(true);
    }, 2500);

    // Контент появляется еще через 0.5 секунды
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 3000);

    return () => {
      clearTimeout(avatarTimer);
      clearTimeout(usernameTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  // Загружаем новости
  useEffect(() => {
    const savedNews = localStorage.getItem('news');
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    }
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Верхнее уведомление */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 flex justify-between items-start">
        <div className="border-2 border-yellow-400 bg-yellow-400/10 backdrop-blur-sm rounded-lg px-6 py-3 animate-slideDown">
          <p className="text-yellow-200">⚠️ Вверху не моё, это реклама сайта</p>
        </div>

        {/* Кнопка входа для админа */}
        <div className="animate-slideDown" style={{ animationDelay: '0.2s' }}>
          <Button
            onClick={onNavigateToAdmin}
            variant="outline"
            className="bg-purple-500/20 border-purple-400/30 text-purple-200 hover:bg-purple-500/30 backdrop-blur-sm"
          >
            <svg className="mr-2" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Админ
          </Button>
        </div>
      </div>

      {/* Анимация "Привет" бегущая с аватаркой */}
      <div 
        className="absolute top-32 left-0 flex items-center gap-4 z-30"
        style={{
          transform: showAvatar ? `translateX(calc(50vw - 100px))` : 'translateX(-200px)',
          opacity: showAvatar ? 0 : 1,
          transition: 'transform 1.5s ease-in-out, opacity 1.5s ease-in-out'
        }}
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center border-4 border-white shadow-2xl">
          <span className="text-3xl">🐸</span>
        </div>
        <span className="text-white text-4xl animate-pulse">
          Привет!
        </span>
      </div>

      {/* Основной контент */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-24 pb-12 px-4">
        {/* Аватарка с эффектом вставки */}
        {showAvatar && (
          <div className="mb-6 animate-scaleRotate">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 flex items-center justify-center border-8 border-white p-1 animate-glow">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center">
                <span className="text-7xl">🐸</span>
              </div>
            </div>
          </div>
        )}

        {/* Имя пользователя */}
        {showUsername && (
          <div className="mb-8 animate-slideUp">
            <h1 className="text-white text-4xl text-center bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Policefrog_official
            </h1>
          </div>
        )}

        {/* Карточка с услугой */}
        {showContent && (
          <div className="w-full max-w-md animate-fadeInScale">
            <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 p-6 rounded-2xl">
              <div className="text-center mb-6">
                <h2 className="text-white text-2xl mb-2">Заказать Эдит</h2>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="text-gray-400 line-through text-xl">10 ₽</span>
                  <span className="text-green-400 text-3xl">5 ₽</span>
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">СКИДКА</span>
                </div>
                <p className="text-white/80 text-sm mb-2">
                  ✨ Скидка по открытию услуги!
                </p>
              </div>

              <div className="bg-white/5 rounded-lg p-4 mb-6 border border-white/10">
                <h3 className="text-white mb-2">Условия:</h3>
                <ul className="text-white/80 text-sm space-y-2">
                  <li>✅ Договоримся про эдит</li>
                  <li>✅ Если не понравился эдит - средства возвращаются обратно</li>
                  <li>✅ Качественная работа</li>
                  <li>✅ Быстрое выполнение</li>
                </ul>
              </div>

              <Button
                onClick={onNavigateToPayment}
                className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white py-6 shadow-lg hover:shadow-xl transition-all"
              >
                💳 Оплатить 5 ₽
              </Button>

              <p className="text-white/60 text-xs text-center mt-4">
                Безопасная оплата через Т-Банк
              </p>
            </Card>
          </div>
        )}

        {/* Блок новостей */}
        {showContent && news.length > 0 && (
          <div className="w-full max-w-md mt-6 animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <svg className="text-cyan-400" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <h2 className="text-white text-xl">Новости</h2>
              </div>
              
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {news.slice(0, 5).map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-colors animate-slideInLeft"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <h3 className="text-white mb-2">{item.title}</h3>
                    <p className="text-white/70 text-sm mb-2 line-clamp-3">
                      {item.content}
                    </p>
                    <p className="text-white/40 text-xs">{item.date}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Декоративные элементы */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl animate-spin-slow" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl animate-spin-reverse" />
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleRotate {
          from { transform: scale(0) rotate(-180deg); }
          to { transform: scale(1) rotate(0deg); }
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.5); }
          50% { box-shadow: 0 0 40px rgba(168, 85, 247, 0.8); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .animate-slideDown { animation: slideDown 0.5s ease-out both; }
        .animate-slideUp { animation: slideUp 0.5s ease-out both; }
        .animate-slideInLeft { animation: slideInLeft 0.5s ease-out both; }
        .animate-scaleRotate { animation: scaleRotate 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) both; }
        .animate-fadeInScale { animation: fadeInScale 0.5s ease-out both; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 25s linear infinite; }
      `}</style>
    </div>
  );
}
