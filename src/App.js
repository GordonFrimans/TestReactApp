import { useState } from 'react';
import './App.css';

// База цитат (Важно: Порядок соответствует номерам картинок 1.jpg, 2.jpg ...)
const QUOTES = [
  "Берем сначало зайца, потом быка за яйца. Потом играем в тенис, и теребим свой Пенис.", // Это будет 1.jpg
"Жопу поднял - место потерял.", // 2.jpg
"Пиво, водка, каньечок через часик я качок.", // 3.jpg
"Я за гречкой ... Тебе брать?", // 4.jpg
"Лучше хуем чистить фары, чем сидеть четыре пары.", // 5.jpg
"Запомни, одна ошибка и ты ошибся...", // 6.jpg
"Когда меня рожали собственно, тогда я и родился.", // 7.jpg
"Цитаты великих людей (Я знаю, что я ничего не знаю).", // 8.jpg
"Я встану на колени в трех случаях: 1-Поднимать ранненого брата, 2-Целуя руку матери, 3-Собирая рассыпавшийся насвай", // 9.jpg
"Пока не доказанно, Не ебет, что сказано." // 10.jpg
];

function App() {
  const [content, setContent] = useState(null);

  const handleRandomize = () => {
    // 1. Генерируем один случайный индекс (от 0 до 9)
    const randomIndex = Math.floor(Math.random() * QUOTES.length);

    // 2. Используем ЭТОТ ЖЕ индекс и для картинки, и для цитаты
    // Картинки у нас называются с 1.jpg, поэтому прибавляем 1 к индексу
    setContent({
      image: `/images/${randomIndex + 1}.jpg`,
      quote: QUOTES[randomIndex]
    });
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif',
      backgroundColor: '#f0f2f5',
      padding: '20px'
    }}>

    <button
    onClick={handleRandomize}
    style={{
      padding: '15px 30px',
      fontSize: '20px',
      fontWeight: 'bold',
      backgroundColor: '#3b82f6',
      color: 'white',
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
          transition: 'transform 0.1s',
          marginBottom: '40px'
    }}
    onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
    onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
    >
    🎲 Получить мудрость
    </button>

    {content && (
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '20px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                 maxWidth: '500px',
                 width: '100%',
                 textAlign: 'center',
                 animation: 'fadeIn 0.5s ease'
      }}>

      <img
      src={content.image}
      alt="Random"
      style={{
        width: '100%',      // Растягиваем на всю ширину контейнера
        height: 'auto',     // Высота подстраивается под пропорции (края не режутся)
    maxHeight: '500px', // Но не даем картинке стать гигантской на больших экранах
    objectFit: 'contain',
    borderRadius: '12px',
    marginBottom: '20px',
    display: 'block'    // Убирает лишние отступы снизу
      }}
      />


      <p style={{
        fontSize: '18px',
        fontStyle: 'italic',
        color: '#333',
        lineHeight: '1.5',
        margin: 0
      }}>
      «{content.quote}»
      </p>
      </div>
    )}

    <style>{`
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      `}</style>

      </div>
  );
}

export default App;
