import React, { useState, useEffect } from 'react';
import apiClient from '../config/api';
import { validateQuestion, validateLoginData } from '../utils/validation';
import LoadingSpinner from './LoadingSpinner';

const AdminPanel = ({ token, onLogout }) => {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);
  
  // Login state
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });
  const [loginErrors, setLoginErrors] = useState({});

  // Dashboard data
  const [dashboardStats, setDashboardStats] = useState(null);
  
  // Questions data
  const [questions, setQuestions] = useState([]);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [questionForm, setQuestionForm] = useState({
    question_text: '',
    option_a: '',
    option_b: '',
    option_c: '',
    option_d: '',
    correct_answer: 'A',
    difficulty_level: 'medium'
  });
  const [questionErrors, setQuestionErrors] = useState({});

  // Test results data
  const [testResults, setTestResults] = useState([]);

  // Setup axios defaults
  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
      loadDashboardData();
    }
  }, [token]);

  // Admin login
  const handleLogin = async (e) => {
    e.preventDefault();
    
    const validation = validateLoginData(loginData);
    if (!validation.isValid) {
      setLoginErrors(validation.errors);
      return;
    }

    setLoading(true);
    setLoginErrors({});
    
    try {
      const response = await apiClient.post('/auth/login', loginData);
      
      if (response.data.success) {
        const newToken = response.data.data.token;
        setIsAuthenticated(true);
        localStorage.setItem('adminToken', newToken);
        loadDashboardData();
        setLoginData({ username: '', password: '' });
      } else {
        setLoginErrors({ general: response.data.message });
      }
    } catch (error) {
      console.error('Login xatosi:', error);
      setLoginErrors({ general: error.message || 'Login jarayonida xatolik yuz berdi!' });
    }
    
    setLoading(false);
  };

  // Load dashboard data
  const loadDashboardData = async () => {
    try {
      const response = await apiClient.get('/admin/dashboard');
      if (response.data.success) {
        setDashboardStats(response.data.data);
      }
    } catch (error) {
      console.error('Dashboard yuklanmadi:', error);
    }
  };

  // Load questions
  const loadQuestions = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/admin/questions');
      if (response.data.success) {
        setQuestions(response.data.data);
      }
    } catch (error) {
      console.error('Savollar yuklanmadi:', error);
      alert('Savollarni yuklashda xatolik!');
    }
    setLoading(false);
  };

  // Load test results
  const loadTestResults = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/admin/test-results');
      if (response.data.success) {
        setTestResults(response.data.data);
      }
    } catch (error) {
      console.error('Test natijalari yuklanmadi:', error);
      alert('Test natijalarini yuklashda xatolik!');
    }
    setLoading(false);
  };

  // Create or update question
  const handleQuestionSubmit = async (e) => {
    e.preventDefault();
    
    const validation = validateQuestion(questionForm);
    if (!validation.isValid) {
      setQuestionErrors(validation.errors);
      return;
    }

    setLoading(true);
    setQuestionErrors({});

    try {
      let response;
      if (editingQuestion) {
        response = await apiClient.put(`/admin/questions/${editingQuestion.id}`, questionForm);
      } else {
        response = await apiClient.post('/admin/questions', questionForm);
      }

      if (response.data.success) {
        alert(editingQuestion ? 'Savol yangilandi!' : 'Yangi savol qo\'shildi!');
        resetQuestionForm();
        loadQuestions();
      } else {
        setQuestionErrors({ general: response.data.message });
      }
    } catch (error) {
      console.error('Savol saqlashda xatolik:', error);
      setQuestionErrors({ general: error.message || 'Savolni saqlashda xatolik yuz berdi!' });
    }
    
    setLoading(false);
  };

  // Delete question
  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm('Haqiqatan ham bu savolni o\'chirishni xohlaysizmi?')) {
      return;
    }

    try {
      const response = await apiClient.delete(`/admin/questions/${questionId}`);
      if (response.data.success) {
        alert('Savol o\'chirildi!');
        loadQuestions();
      } else {
        alert('Xatolik: ' + response.data.message);
      }
    } catch (error) {
      console.error('Savolni o\'chirishda xatolik:', error);
      alert('Savolni o\'chirishda xatolik yuz berdi!');
    }
  };

  // Edit question
  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setQuestionForm({
      question_text: question.question_text,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      correct_answer: question.correct_answer,
      difficulty_level: question.difficulty_level || 'medium'
    });
    setQuestionErrors({});
    setCurrentTab('questions');
  };

  // Reset form
  const resetQuestionForm = () => {
    setEditingQuestion(null);
    setQuestionForm({
      question_text: '',
      option_a: '',
      option_b: '',
      option_c: '',
      option_d: '',
      correct_answer: 'A',
      difficulty_level: 'medium'
    });
    setQuestionErrors({});
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminToken');
    onLogout();
  };

  // Login form
  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="container">
          <div className="login-card">
            <h2>🔐 Admin Panel</h2>
            <p>Administrator sifatida kirish</p>
            
            {loginErrors.general && (
              <div className="validation-summary">
                <h4>⚠️ Xatolik</h4>
                <p>{loginErrors.general}</p>
              </div>
            )}
            
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="username">Foydalanuvchi nomi:</label>
                <input
                  type="text"
                  id="username"
                  value={loginData.username}
                  onChange={(e) => {
                    setLoginData({...loginData, username: e.target.value});
                    if (loginErrors.username) {
                      setLoginErrors(prev => ({...prev, username: ''}));
                    }
                  }}
                  placeholder="admin"
                  className={`form-input ${loginErrors.username ? 'error' : ''}`}
                  required
                />
                {loginErrors.username && <div className="error-message">{loginErrors.username}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Parol:</label>
                <input
                  type="password"
                  id="password"
                  value={loginData.password}
                  onChange={(e) => {
                    setLoginData({...loginData, password: e.target.value});
                    if (loginErrors.password) {
                      setLoginErrors(prev => ({...prev, password: ''}));
                    }
                  }}
                  placeholder="••••••••"
                  className={`form-input ${loginErrors.password ? 'error' : ''}`}
                  required
                />
                {loginErrors.password && <div className="error-message">{loginErrors.password}</div>}
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-large"
                disabled={loading}
              >
                {loading ? <LoadingSpinner size="small" /> : null}
                {loading ? 'Tekshirilmoqda...' : '🚪 Kirish'}
              </button>
            </form>

            <div className="login-help">
              <p><strong>Demo uchun:</strong></p>
              <p>Username: admin</p>
              <p>Password: admin123</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tab switching
  const switchTab = (tab) => {
    setCurrentTab(tab);
    if (tab === 'questions' && questions.length === 0) {
      loadQuestions();
    } else if (tab === 'results' && testResults.length === 0) {
      loadTestResults();
    }
  };

  return (
    <div className="admin-panel">
      <div className="container">
        {/* Admin Header */}
        <div className="admin-header">
          <h1>⚙️ Admin Panel</h1>
          <div className="admin-actions">
            <span className="welcome">Xush kelibsiz, Admin!</span>
            <button className="btn btn-danger" onClick={handleLogout}>
              🚪 Chiqish
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${currentTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => switchTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`tab-btn ${currentTab === 'questions' ? 'active' : ''}`}
            onClick={() => switchTab('questions')}
          >
            📝 Savollar
          </button>
          <button 
            className={`tab-btn ${currentTab === 'results' ? 'active' : ''}`}
            onClick={() => switchTab('results')}
          >
            📈 Test Natijalari
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Dashboard Tab */}
          {currentTab === 'dashboard' && (
            <div className="dashboard-tab">
              <h2>📊 Tizim Statistikasi</h2>
              
              {dashboardStats ? (
                <div className="stats-grid">
                  <div className="stat-card total-questions">
                    <div className="stat-icon">❓</div>
                    <div className="stat-info">
                      <h3>{dashboardStats.totalQuestions}</h3>
                      <p>Jami Savollar</p>
                    </div>
                  </div>

                  <div className="stat-card total-tests">
                    <div className="stat-icon">📋</div>
                    <div className="stat-info">
                      <h3>{dashboardStats.totalTests}</h3>
                      <p>Topshirilgan Testlar</p>
                    </div>
                  </div>

                  <div className="stat-card avg-score">
                    <div className="stat-icon">🎯</div>
                    <div className="stat-info">
                      <h3>{dashboardStats.averageScore.toFixed(1)}%</h3>
                      <p>O'rtacha Ball</p>
                    </div>
                  </div>

                  <div className="stat-card high-score">
                    <div className="stat-icon">🏆</div>
                    <div className="stat-info">
                      <h3>{dashboardStats.highestScore}%</h3>
                      <p>Eng Yuqori Ball</p>
                    </div>
                  </div>
                </div>
              ) : (
                <LoadingSpinner message="Dashboard yuklanmoqda..." />
              )}

              <div className="quick-actions">
                <h3>⚡ Tezkor Amallar</h3>
                <div className="action-buttons">
                  <button 
                    className="btn btn-primary"
                    onClick={() => switchTab('questions')}
                  >
                    ➕ Yangi Savol Qo'shish
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => switchTab('results')}
                  >
                    📊 Natijalarni Ko'rish
                  </button>
                  <button 
                    className="btn btn-outline"
                    onClick={loadDashboardData}
                  >
                    🔄 Yangilash
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Questions Tab */}
          {currentTab === 'questions' && (
            <div className="questions-tab">
              <h2>📝 Savollar Boshqaruvi</h2>
              
              {/* Question Form */}
              <div className="question-form-section">
                <h3>{editingQuestion ? '✏️ Savolni Tahrirlash' : '➕ Yangi Savol Qo\'shish'}</h3>
                
                {questionErrors.general && (
                  <div className="validation-summary">
                    <h4>⚠️ Xatolik</h4>
                    <p>{questionErrors.general}</p>
                  </div>
                )}

                {questionErrors.duplicate_options && (
                  <div className="validation-summary">
                    <h4>⚠️ Xatolik</h4>
                    <p>{questionErrors.duplicate_options}</p>
                  </div>
                )}
                
                <form onSubmit={handleQuestionSubmit} className="question-form">
                  <div className="form-row">
                    <div className="form-group full-width">
                      <label>Savol matni:</label>
                      <textarea
                        value={questionForm.question_text}
                        onChange={(e) => {
                          setQuestionForm({...questionForm, question_text: e.target.value});
                          if (questionErrors.question_text) {
                            setQuestionErrors(prev => ({...prev, question_text: ''}));
                          }
                        }}
                        placeholder="Savolni kiriting..."
                        className={`form-textarea ${questionErrors.question_text ? 'error' : ''}`}
                        required
                        rows="3"
                      />
                      {questionErrors.question_text && <div className="error-message">{questionErrors.question_text}</div>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>A) Variant:</label>
                      <input
                        type="text"
                        value={questionForm.option_a}
                        onChange={(e) => {
                          setQuestionForm({...questionForm, option_a: e.target.value});
                          if (questionErrors.option_a) {
                            setQuestionErrors(prev => ({...prev, option_a: ''}));
                          }
                        }}
                        placeholder="A variantini kiriting"
                        className={`form-input ${questionErrors.option_a ? 'error' : ''}`}
                        required
                      />
                      {questionErrors.option_a && <div className="error-message">{questionErrors.option_a}</div>}
                    </div>
                    <div className="form-group">
                      <label>B) Variant:</label>
                      <input
                        type="text"
                        value={questionForm.option_b}
                        onChange={(e) => {
                          setQuestionForm({...questionForm, option_b: e.target.value});
                          if (questionErrors.option_b) {
                            setQuestionErrors(prev => ({...prev, option_b: ''}));
                          }
                        }}
                        placeholder="B variantini kiriting"
                        className={`form-input ${questionErrors.option_b ? 'error' : ''}`}
                        required
                      />
                      {questionErrors.option_b && <div className="error-message">{questionErrors.option_b}</div>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>C) Variant:</label>
                      <input
                        type="text"
                        value={questionForm.option_c}
                        onChange={(e) => {
                          setQuestionForm({...questionForm, option_c: e.target.value});
                          if (questionErrors.option_c) {
                            setQuestionErrors(prev => ({...prev, option_c: ''}));
                          }
                        }}
                        placeholder="C variantini kiriting"
                        className={`form-input ${questionErrors.option_c ? 'error' : ''}`}
                        required
                      />
                      {questionErrors.option_c && <div className="error-message">{questionErrors.option_c}</div>}
                    </div>
                    <div className="form-group">
                      <label>D) Variant:</label>
                      <input
                        type="text"
                        value={questionForm.option_d}
                        onChange={(e) => {
                          setQuestionForm({...questionForm, option_d: e.target.value});
                          if (questionErrors.option_d) {
                            setQuestionErrors(prev => ({...prev, option_d: ''}));
                          }
                        }}
                        placeholder="D variantini kiriting"
                        className={`form-input ${questionErrors.option_d ? 'error' : ''}`}
                        required
                      />
                      {questionErrors.option_d && <div className="error-message">{questionErrors.option_d}</div>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>To'g'ri javob:</label>
                      <select
                        value={questionForm.correct_answer}
                        onChange={(e) => setQuestionForm({...questionForm, correct_answer: e.target.value})}
                        className="form-select"
                        required
                      >
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="D">D</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Qiyinchilik darajasi:</label>
                      <select
                        value={questionForm.difficulty_level}
                        onChange={(e) => setQuestionForm({...questionForm, difficulty_level: e.target.value})}
                        className="form-select"
                      >
                        <option value="easy">Oson</option>
                        <option value="medium">O'rta</option>
                        <option value="hard">Qiyin</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? <LoadingSpinner size="small" /> : null}
                      {loading ? 'Saqlanmoqda...' : (editingQuestion ? '💾 Yangilash' : '➕ Qo\'shish')}
                    </button>
                    
                    {editingQuestion && (
                      <button 
                        type="button" 
                        className="btn btn-secondary"
                        onClick={resetQuestionForm}
                      >
                        ❌ Bekor qilish
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Questions List */}
              <div className="questions-list-section">
                <div className="section-header">
                  <h3>📋 Mavjud Savollar</h3>
                  <button 
                    className="btn btn-outline"
                    onClick={loadQuestions}
                    disabled={loading}
                  >
                    🔄 Yangilash
                  </button>
                </div>

                {questions.length > 0 ? (
                  <div className="questions-table">
                    {questions.map((question, index) => (
                      <div key={question.id} className="question-item">
                        <div className="question-header">
                          <span className="question-number">#{index + 1}</span>
                          <span className={`difficulty-badge ${question.difficulty_level}`}>
                            {question.difficulty_level === 'easy' ? 'Oson' : 
                             question.difficulty_level === 'medium' ? 'O\'rta' : 'Qiyin'}
                          </span>
                          <div className="question-actions">
                            <button 
                              className="btn btn-sm btn-secondary"
                              onClick={() => handleEditQuestion(question)}
                            >
                              ✏️ Tahrirlash
                            </button>
                            <button 
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDeleteQuestion(question.id)}
                            >
                              🗑️ O'chirish
                            </button>
                          </div>
                        </div>
                        
                        <div className="question-content">
                          <h4>{question.question_text}</h4>
                          <div className="options">
                            <div className={`option ${question.correct_answer === 'A' ? 'correct' : ''}`}>
                              <strong>A)</strong> {question.option_a}
                            </div>
                            <div className={`option ${question.correct_answer === 'B' ? 'correct' : ''}`}>
                              <strong>B)</strong> {question.option_b}
                            </div>
                            <div className={`option ${question.correct_answer === 'C' ? 'correct' : ''}`}>
                              <strong>C)</strong> {question.option_c}
                            </div>
                            <div className={`option ${question.correct_answer === 'D' ? 'correct' : ''}`}>
                              <strong>D)</strong> {question.option_d}
                            </div>
                          </div>
                          <div className="question-meta">
                            <span>To'g'ri javob: <strong>{question.correct_answer}</strong></span>
                            <span>Yaratilgan: {new Date(question.created_at).toLocaleDateString('uz-UZ')}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <h4>📝 Savollar topilmadi</h4>
                    <p>Hozircha savollar mavjud emas. Birinchi savolni qo'shing!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Test Results Tab */}
          {currentTab === 'results' && (
            <div className="results-tab">
              <h2>📈 Test Natijalari</h2>
              
              <div className="section-header">
                <h3>📊 So'nggi Test Natijalari</h3>
                <button 
                  className="btn btn-outline"
                  onClick={loadTestResults}
                  disabled={loading}
                >
                  🔄 Yangilash
                </button>
              </div>

              {testResults.length > 0 ? (
                <div className="results-table">
                  <div className="table-header">
                    <div>👤 Foydalanuvchi</div>
                    <div>📊 Natija</div>
                    <div>✅ To'g'ri</div>
                    <div>📅 Sana</div>
                    <div>⏱️ Vaqt</div>
                  </div>
                  
                  {testResults.map((result) => (
                    <div key={result.id} className="table-row">
                      <div className="user-info">
                        <strong>{result.user_name || 'Anonymous'}</strong>
                      </div>
                      <div className="score-info">
                        <span className={`score-badge ${
                          result.score_percentage >= 80 ? 'excellent' :
                          result.score_percentage >= 60 ? 'good' :
                          result.score_percentage >= 40 ? 'average' : 'poor'
                        }`}>
                          {result.score_percentage}%
                        </span>
                      </div>
                      <div className="correct-answers">
                        {result.correct_answers}/{result.total_questions}
                      </div>
                      <div className="test-date">
                        {new Date(result.end_time).toLocaleDateString('uz-UZ')}
                      </div>
                      <div className="test-time">
                        {new Date(result.end_time).toLocaleTimeString('uz-UZ', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h4>📊 Test natijalari topilmadi</h4>
                  <p>Hozircha hech kim test topshirmagan.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;