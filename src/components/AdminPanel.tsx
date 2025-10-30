import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useToast } from './ui/sonner';

interface News {
  id: string;
  title: string;
  content: string;
  date: string;
}

interface AdminPanelProps {
  onLogout: () => void;
}

export function AdminPanel({ onLogout }: AdminPanelProps) {
  const [news, setNews] = useState<News[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const { showToast } = useToast();

  // Загружаем новости из localStorage
  useEffect(() => {
    const savedNews = localStorage.getItem('news');
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    }
  }, []);

  // Сохраняем новости в localStorage
  const saveNews = (newNews: News[]) => {
    localStorage.setItem('news', JSON.stringify(newNews));
    setNews(newNews);
  };

  // Добавить новость
  const handleAddNews = () => {
    if (!title.trim() || !content.trim()) {
      showToast('Заполните все поля!', 'error');
      return;
    }

    const newNews: News = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      date: new Date().toLocaleDateString('ru-RU'),
    };

    const updatedNews = [newNews, ...news];
    saveNews(updatedNews);
    setTitle('');
    setContent('');
    showToast('Новость добавлена!', 'success');
  };

  // Удалить новость
  const handleDeleteNews = (id: string) => {
    const updatedNews = news.filter((item) => item.id !== id);
    saveNews(updatedNews);
    showToast('Новость удалена!', 'success');
  };

  // Начать редактирование
  const handleEditStart = (item: News) => {
    setEditingId(item.id);
    setTitle(item.title);
    setContent(item.content);
  };

  // Сохранить изменения
  const handleEditSave = () => {
    if (!title.trim() || !content.trim()) {
      showToast('Заполните все поля!', 'error');
      return;
    }

    const updatedNews = news.map((item) =>
      item.id === editingId
        ? { ...item, title: title.trim(), content: content.trim() }
        : item
    );
    saveNews(updatedNews);
    setEditingId(null);
    setTitle('');
    setContent('');
    showToast('Новость обновлена!', 'success');
  };

  // Отменить редактирование
  const handleEditCancel = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    onLogout();
    showToast('Вы вышли из системы', 'success');
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Шапка */}
        <div className="flex items-center justify-between mb-8 animate-slideDown">
          <div>
            <h1 className="text-white text-3xl mb-2">Админ-панель</h1>
            <p className="text-white/60">Управление новостями сайта</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="bg-red-500/20 border-red-400/30 text-red-200 hover:bg-red-500/30"
          >
            <svg className="mr-2" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Выйти
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Форма добавления/редактирования */}
          <div className="animate-slideLeft">
            <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 p-6 rounded-2xl">
              <h2 className="text-white text-xl mb-4">
                {editingId ? 'Редактировать новость' : 'Добавить новость'}
              </h2>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-white mb-2">
                    Заголовок
                  </Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Введите заголовок новости"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>

                <div>
                  <Label htmlFor="content" className="text-white mb-2">
                    Содержание
                  </Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Введите текст новости"
                    rows={6}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 resize-none"
                  />
                </div>

                {editingId ? (
                  <div className="flex gap-2">
                    <Button
                      onClick={handleEditSave}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                    >
                      <svg className="mr-2" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                      </svg>
                      Сохранить
                    </Button>
                    <Button
                      onClick={handleEditCancel}
                      variant="outline"
                      className="bg-white/5 border-white/20 text-white hover:bg-white/10"
                    >
                      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={handleAddNews}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    <svg className="mr-2" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Добавить новость
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Список новостей */}
          <div className="animate-slideRight" style={{ animationDelay: '0.1s' }}>
            <Card className="bg-white/10 backdrop-blur-lg border-2 border-white/20 p-6 rounded-2xl">
              <h2 className="text-white text-xl mb-4">
                Все новости ({news.length})
              </h2>

              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {news.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-white/40">Новостей пока нет</p>
                    <p className="text-white/30 text-sm mt-2">
                      Добавьте первую новость слева
                    </p>
                  </div>
                ) : (
                  news.map((item, index) => (
                    <div
                      key={item.id}
                      className={`bg-white/5 border rounded-lg p-4 animate-fadeIn ${
                        editingId === item.id
                          ? 'border-yellow-400/50 bg-yellow-500/10'
                          : 'border-white/10'
                      }`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-white mb-1 truncate">
                            {item.title}
                          </h3>
                          <p className="text-white/60 text-sm line-clamp-2 mb-2">
                            {item.content}
                          </p>
                          <p className="text-white/40 text-xs">{item.date}</p>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <Button
                            size="sm"
                            onClick={() => handleEditStart(item)}
                            className="bg-blue-500/20 border border-blue-400/30 text-blue-200 hover:bg-blue-500/30 h-8 w-8 p-0"
                          >
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeleteNews(item.id)}
                            className="bg-red-500/20 border border-red-400/30 text-red-200 hover:bg-red-500/30 h-8 w-8 p-0"
                          >
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideDown { animation: slideDown 0.5s ease-out; }
        .animate-slideLeft { animation: slideLeft 0.5s ease-out; }
        .animate-slideRight { animation: slideRight 0.5s ease-out; }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out both; }
      `}</style>
    </div>
  );
}
