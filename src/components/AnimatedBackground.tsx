import { useEffect, useState } from 'react';

export function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number }>>([]);

  useEffect(() => {
    // Создаем случайные частицы
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Анимированный градиент */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          animation: 'gradientShift 15s linear infinite',
        }}
      />

      {/* Плавающие частицы */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white/20 backdrop-blur-sm"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Волны */}
      <div className="absolute inset-0">
        <div
          className="absolute bottom-0 left-0 right-0 h-64"
          style={{
            backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)',
            backgroundSize: '200% 100%',
            animation: 'wave 20s linear infinite',
          }}
        />
      </div>

      {/* Светящиеся орбы */}
      <div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'orb1 20s ease-in-out infinite',
        }}
      />

      <div
        className="absolute right-0 bottom-0 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'orb2 25s ease-in-out infinite',
        }}
      />

      <style>{`
        @keyframes gradientShift {
          0%, 100% {
            background: radial-gradient(circle at 0% 0%, rgba(120, 119, 198, 0.3) 0%, transparent 50%);
          }
          25% {
            background: radial-gradient(circle at 100% 100%, rgba(74, 222, 128, 0.3) 0%, transparent 50%);
          }
          50% {
            background: radial-gradient(circle at 0% 100%, rgba(251, 191, 36, 0.3) 0%, transparent 50%);
          }
          75% {
            background: radial-gradient(circle at 100% 0%, rgba(239, 68, 68, 0.3) 0%, transparent 50%);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-30px) translateX(10px);
            opacity: 0.5;
          }
        }

        @keyframes wave {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 100% 0%;
          }
        }

        @keyframes orb1 {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(100px, -100px);
          }
        }

        @keyframes orb2 {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-100px, 100px);
          }
        }
      `}</style>
    </div>
  );
}
