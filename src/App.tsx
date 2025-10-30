import { useState, useEffect } from 'react';
import { MainPage } from './components/MainPage';
import { PaymentPage } from './components/PaymentPage';
import { SuccessPage } from './components/SuccessPage';
import { AdminLogin } from './components/AdminLogin';
import { AdminPanel } from './components/AdminPanel';
import { AnimatedBackground } from './components/AnimatedBackground';
import { ToastProvider } from './components/ui/sonner';

type PageType = 'main' | 'payment' | 'success' | 'adminLogin' | 'adminPanel';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('main');
  const [isAdmin, setIsAdmin] = useState(false);

  // Проверяем сессию админа при загрузке
  useEffect(() => {
    const adminLoggedIn = localStorage.getItem('adminLoggedIn');
    if (adminLoggedIn === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setCurrentPage('adminPanel');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setCurrentPage('main');
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 relative">
        {/* Живой анимированный фон */}
        <AnimatedBackground />

        {/* Контент */}
        <div className="relative z-10">
          {currentPage === 'main' && (
            <MainPage 
              onNavigateToPayment={() => setCurrentPage('payment')} 
              onNavigateToAdmin={() => setCurrentPage('adminLogin')}
            />
          )}
          {currentPage === 'payment' && (
            <PaymentPage onPaymentSuccess={() => setCurrentPage('success')} />
          )}
          {currentPage === 'success' && (
            <SuccessPage onBackToHome={() => setCurrentPage('main')} />
          )}
          {currentPage === 'adminLogin' && (
            <AdminLogin 
              onLoginSuccess={handleAdminLogin}
              onBack={() => setCurrentPage('main')}
            />
          )}
          {currentPage === 'adminPanel' && (
            <AdminPanel onLogout={handleAdminLogout} />
          )}
        </div>
      </div>
    </ToastProvider>
  );
}
