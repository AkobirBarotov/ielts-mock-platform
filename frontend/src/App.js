import React, { useState } from 'react';
import './App.css';
import TestPage from './components/TestPage';
import ResultPage from './components/ResultPage';
import AdminPanel from './components/AdminPanel';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [testResult, setTestResult] = useState(null);
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken'));
  const [isLoading, setIsLoading] = useState(false);

  const handleTestComplete = (result) => {
    setTestResult(result);
    setCurrentPage('result');
  };

  const handleAdminLogin = (token) => {
    setAdminToken(token);
    localStorage.setItem('adminToken', token);
    setCurrentPage('admin');
  };

  const handleAdminLogout = () => {
    setAdminToken(null);
    localStorage.removeItem('adminToken');
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'test':
        return <TestPage onTestComplete={handleTestComplete} />;
      case 'result':
        return <ResultPage result={testResult} onStartNewTest={() => setCurrentPage('test')} />;
      case 'admin':
        return <AdminPanel token={adminToken} onLogout={handleAdminLogout} />;
      default:
        return (
          <div className="home-page">
            <div className="container">
              <header className="hero">
                <h1>🎯 IELTS Mock Test Platform</h1>
                <p>IELTS imtihoniga tayyorgarlik ko'ring va o'z bilimingizni sinab ko'ring!</p>
              </header>

              <div className="features">
                <div className="feature-card">
                  <h3>📝 Real IELTS Format</h3>
                  <p>Haqiqiy IELTS imtihoni formatida savollar</p>
                </div>
                <div className="feature-card">
                  <h3>⏱️ Vaqt Nazorati</h3>
                  <p>10 daqiqalik taymer bilan real sharoitni his qiling</p>
                </div>
                <div className="feature-card">
                  <h3>📊 Batafsil Natijalar</h3>
                  <p>Har bir savol uchun batafsil tahlil va tushuntirish</p>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  className="btn btn-primary btn-large"
                  onClick={() => setCurrentPage('test')}
                  aria-label="IELTS test boshlash"
                >
                  📚 Testni Boshlash
                </button>
                
                <button 
                  className="btn btn-secondary"
                  onClick={() => setCurrentPage('admin')}
                  aria-label="Admin panelga kirish"
                >
                  ⚙️ Admin Panel
                </button>
              </div>

              <div className="stats">
                <div className="stat">
                  <h4>1000+</h4>
                  <p>Test Topshiruvchilar</p>
                </div>
                <div className="stat">
                  <h4>500+</h4>
                  <p>Savollar Bazasi</p>
                </div>
                <div className="stat">
                  <h4>85%</h4>
                  <p>O'rtacha Ball</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="App">
        <a href="#main-content" className="skip-link">
          
        </a>
        
        <nav className="navbar" role="navigation" aria-label="Asosiy navigatsiya">
          <div className="nav-container">
            <h2 
              className="nav-logo"
              onClick={() => setCurrentPage('home')}
              style={{ cursor: 'pointer' }}
              tabIndex="0"
              onKeyPress={(e) => e.key === 'Enter' && setCurrentPage('home')}
              aria-label="IELTS Mock Test - bosh sahifaga o'tish"
            >
              IELTS Mock Test
            </h2>
            <div className="nav-links">
              <button 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => setCurrentPage('home')}
                aria-label="Bosh sahifaga o'tish"
                aria-current={currentPage === 'home' ? 'page' : undefined}
              >
                Bosh Sahifa
              </button>
              <button 
                className={`nav-link ${currentPage === 'test' ? 'active' : ''}`}
                onClick={() => setCurrentPage('test')}
                aria-label="Test sahifasiga o'tish"
                aria-current={currentPage === 'test' ? 'page' : undefined}
              >
                Test
              </button>
              {adminToken && (
                <button 
                  className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('admin')}
                  aria-label="Admin panelga o'tish"
                  aria-current={currentPage === 'admin' ? 'page' : undefined}
                >
                  Admin
                </button>
              )}
            </div>
          </div>
        </nav>

        <main className="main-content" id="main-content" role="main">
          {isLoading && <LoadingSpinner overlay message="Sahifa yuklanmoqda..." />}
          {renderCurrentPage()}
        </main>

        <footer className="footer" role="contentinfo">
          <div className="container">
            <p>&copy; 2024 IELTS Mock Test Platform. Barcha huquqlar himoyalangan.</p>
            <p>
              <a href="#privacy" className="footer-link">Maxfiylik Siyosati</a> | 
              <a href="#terms" className="footer-link">Foydalanish Shartlari</a> | 
              <a href="#contact" className="footer-link">Aloqa</a>
            </p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;