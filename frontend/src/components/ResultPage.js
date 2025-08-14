import React, { useState } from 'react';

const ResultPage = ({ result, onStartNewTest }) => {
  const [showDetailedResults, setShowDetailedResults] = useState(false);

  if (!result) {
    return (
      <div className="error-page">
        <div className="container">
          <h2>❌ Natija topilmadi</h2>
          <p>Test natijalarini ko'rsatishda xatolik yuz berdi.</p>
          <button className="btn btn-primary" onClick={onStartNewTest}>
            Yangi Test Boshlash
          </button>
        </div>
      </div>
    );
  }

  const {
    totalQuestions,
    correctAnswers,
    scorePercentage,
    detailedResults,
    completedAt
  } = result;

  // Score analysis
  const getScoreAnalysis = (percentage) => {
    if (percentage >= 90) return { 
      level: 'A\'lo', 
      message: 'Ajoyib natija! Siz IELTS ga tayyor ko\'rinasiz!',
      color: '#28a745',
      emoji: '🎉'
    };
    if (percentage >= 80) return { 
      level: 'Yaxshi', 
      message: 'Yaxshi natija! Yana bir oz mashq qilsangiz mukammal bo\'ladi.',
      color: '#17a2b8',
      emoji: '👏'
    };
    if (percentage >= 70) return { 
      level: 'O\'rta', 
      message: 'Yaxshi boshlanish! Qo\'shimcha tayyorgarlik tavsiya etiladi.',
      color: '#ffc107',
      emoji: '💪'
    };
    if (percentage >= 60) return { 
      level: 'Qoniqarli', 
      message: 'Asosiy bilimlar bor, lekin ko\'proq mashq kerak.',
      color: '#fd7e14',
      emoji: '📚'
    };
    return { 
      level: 'Qoniqarsiz', 
      message: 'Ko\'proq tayyorgarlik va mashq qilish kerak.',
      color: '#dc3545',
      emoji: '📖'
    };
  };

  const analysis = getScoreAnalysis(scorePercentage);

  // Calculate statistics
  const statistics = {
    accuracy: ((correctAnswers / totalQuestions) * 100).toFixed(1),
    wrongAnswers: totalQuestions - correctAnswers,
    completionTime: new Date(completedAt).toLocaleString('uz-UZ')
  };

  return (
    <div className="result-page">
      <div className="container">
        {/* Main Result Card */}
        <div className="result-card main-result">
          <div className="result-header">
            <h1>{analysis.emoji} Test Yakunlandi!</h1>
            <p className="completion-time">
              📅 Yakunlangan vaqt: {statistics.completionTime}
            </p>
          </div>

          {/* Score Circle */}
          <div className="score-circle-container">
            <div 
              className="score-circle"
              style={{ 
                background: `conic-gradient(${analysis.color} ${scorePercentage * 3.6}deg, #e9ecef 0deg)` 
              }}
            >
              <div className="score-inner">
                <span className="score-percentage">{scorePercentage}%</span>
                <span className="score-level">{analysis.level}</span>
              </div>
            </div>
          </div>

          <div className="score-analysis">
            <h3 style={{ color: analysis.color }}>{analysis.message}</h3>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card correct">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{correctAnswers}</h3>
              <p>To'g'ri Javoblar</p>
            </div>
          </div>

          <div className="stat-card wrong">
            <div className="stat-icon">❌</div>
            <div className="stat-info">
              <h3>{statistics.wrongAnswers}</h3>
              <p>Noto'g'ri Javoblar</p>
            </div>
          </div>

          <div className="stat-card total">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{totalQuestions}</h3>
              <p>Jami Savollar</p>
            </div>
          </div>

          <div className="stat-card accuracy">
            <div className="stat-icon">🎯</div>
            <div className="stat-info">
              <h3>{statistics.accuracy}%</h3>
              <p>Aniqlik</p>
            </div>
          </div>
        </div>

        {/* Detailed Results Toggle */}
        <div className="detailed-toggle">
          <button 
            className="btn btn-outline"
            onClick={() => setShowDetailedResults(!showDetailedResults)}
          >
            {showDetailedResults ? '🔼 Batafsil natijalarni yashirish' : '🔽 Batafsil natijalarni ko\'rish'}
          </button>
        </div>

        {/* Detailed Results */}
        {showDetailedResults && detailedResults && (
          <div className="detailed-results">
            <h3>📋 Batafsil Natijalar</h3>
            
            <div className="questions-review">
              {detailedResults.map((item, index) => (
                <div 
                  key={item.questionId} 
                  className={`question-review ${item.isCorrect ? 'correct' : 'incorrect'}`}
                >
                  <div className="question-number">
                    <span className={`number ${item.isCorrect ? 'correct' : 'incorrect'}`}>
                      {index + 1}
                    </span>
                    {item.isCorrect ? '✅' : '❌'}
                  </div>

                  <div className="question-content">
                    <h4>{item.questionText}</h4>
                    
                    <div className="options-review">
                      {Object.entries(item.options).map(([letter, text]) => {
                        const isCorrect = letter === item.correctAnswer;
                        const isUserAnswer = letter === item.userAnswer;
                        
                        return (
                          <div 
                            key={letter}
                            className={`option-review ${
                              isCorrect ? 'correct-answer' : ''
                            } ${
                              isUserAnswer && !isCorrect ? 'user-wrong' : ''
                            } ${
                              isUserAnswer && isCorrect ? 'user-correct' : ''
                            }`}
                          >
                            <span className="option-letter">{letter}</span>
                            <span className="option-text">{text}</span>
                            {isCorrect && <span className="correct-icon">✓</span>}
                            {isUserAnswer && !isCorrect && <span className="wrong-icon">✗</span>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="answer-summary">
                      <span className="user-answer">
                        Sizning javobingiz: <strong>{item.userAnswer || 'Javob berilmagan'}</strong>
                      </span>
                      <span className="correct-answer-label">
                        To'g'ri javob: <strong>{item.correctAnswer}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Analysis */}
        <div className="performance-analysis">
          <h3>📈 Tahlil va Tavsiyalar</h3>
          
          <div className="analysis-grid">
            <div className="analysis-card">
              <h4>🎯 Sizning Kuchli Tomonlaringiz</h4>
              <ul>
                {scorePercentage >= 80 && <li>Yaxshi vaqt boshqaruvi</li>}
                {correctAnswers >= totalQuestions * 0.7 && <li>Asosiy mavzularni yaxshi bilish</li>}
                {scorePercentage >= 70 && <li>Mantiqiy fikrlash qobiliyati</li>}
                {scorePercentage < 50 && <li>Harakat va ishtirok</li>}
              </ul>
            </div>

            <div className="analysis-card">
              <h4>📚 Takomillashtirish Sohalari</h4>
              <ul>
                {scorePercentage < 80 && <li>Ko'proq mashq va takrorlash</li>}
                {statistics.wrongAnswers > totalQuestions * 0.3 && <li>Tez-tez xato qilinadigan mavzularni o'rganish</li>}
                {scorePercentage < 60 && <li>Asosiy grammatika va lug'at</li>}
                <li>Vaqtni samarali boshqarish</li>
              </ul>
            </div>

            <div className="analysis-card">
              <h4>💡 Keyingi Qadamlar</h4>
              <ul>
                <li>Noto'g'ri javob bergan savollarni qayta ko'rib chiqing</li>
                <li>Har kuni 15-20 daqiqa mashq qiling</li>
                <li>IELTS test strategiyalarini o'rganing</li>
                <li>Yangi so'zlarni kundalik hayotda qo'llang</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button 
            className="btn btn-primary btn-large"
            onClick={onStartNewTest}
          >
            🔄 Yangi Test Boshlash
          </button>
          
          <button 
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            🖨️ Natijani Chop Etish
          </button>
          
          <button 
            className="btn btn-outline"
            onClick={() => {
              const shareText = `IELTS Mock Test natijam: ${scorePercentage}% (${correctAnswers}/${totalQuestions} to'g'ri javob)`;
              if (navigator.share) {
                navigator.share({
                  title: 'IELTS Test Natijam',
                  text: shareText,
                  url: window.location.href
                });
              } else {
                navigator.clipboard.writeText(shareText);
                alert('Natija clipboard ga nusxalandi!');
              }
            }}
          >
            📤 Natijani Ulashish
          </button>
        </div>

        {/* Motivational Quote */}
        <div className="motivation-card">
          <h3>💪 Motivatsion Xabar</h3>
          <blockquote>
            {scorePercentage >= 90 ? 
              "Ajoyib! Siz haqiqatan ham yaxshi tayyorgarlik ko'rgansiz. IELTS imtihonida muvaffaqiyat sizni kutmoqda!" :
            scorePercentage >= 70 ? 
              "Yaxshi natija! Bir oz ko'proq mashq bilan siz yanada yuqori natijaga erishishingiz mumkin." :
            scorePercentage >= 50 ?
              "Yaxshi boshlanish! Har kuni ozgina mashq qilsangiz, tez orada yaxshi natijalar ko'rasiz." :
              "Hech qachon taslim bo'lmang! Har bir mashq sizni maqsadingizga yaqinlashtiradi. Davom eting!"
            }
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;