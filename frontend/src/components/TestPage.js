import React, { useState, useEffect } from 'react';
import apiClient from '../config/api';
import { validateUserName, validateQuestionCount } from '../utils/validation';
import LoadingSpinner from './LoadingSpinner';

const TestPage = ({ onTestComplete }) => {
  const [testData, setTestData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const [questionCount, setQuestionCount] = useState(10);
  const [testStarted, setTestStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Timer effect
  useEffect(() => {
    let timer;
    if (testStarted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [testStarted, timeLeft]);

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const validateForm = () => {
    const nameValidation = validateUserName(userName);
    const countValidation = validateQuestionCount(questionCount);
    
    const newErrors = {};
    
    if (!nameValidation.isValid) {
      newErrors.userName = nameValidation.errors.user_name;
    }
    
    if (!countValidation.isValid) {
      newErrors.questionCount = countValidation.error;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const startTest = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.post('/test/start', {
        user_name: userName.trim(),
        question_count: parseInt(questionCount)
      });

      if (response.data.success) {
        setTestData(response.data.data);
        setTestStarted(true);
        setTimeLeft(response.data.data.timeLimit || 600);
        setErrors({});
      } else {
        setErrors({ general: response.data.message });
      }
    } catch (error) {
      console.error('Test boshlash xatosi:', error);
      setErrors({ general: error.message || 'Test boshlashda xatolik yuz berdi!' });
    }
    setLoading(false);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmitTest = async () => {
    if (submitting) return;
    
    setSubmitting(true);
    try {
      const formattedAnswers = testData.questions.map(q => ({
        questionId: q.id,
        userAnswer: answers[q.id] || null
      }));

      const response = await apiClient.post('/test/submit', {
        sessionId: testData.sessionId,
        answers: formattedAnswers
      });

      if (response.data.success) {
        onTestComplete(response.data.data);
      } else {
        setErrors({ general: response.data.message });
      }
    } catch (error) {
      console.error('Test yuborish xatosi:', error);
      setErrors({ general: error.message || 'Test yuborishda xatolik yuz berdi!' });
    }
    setSubmitting(false);
  };

  const goToQuestion = (index) => {
    setCurrentQuestionIndex(index);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < testData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  if (!testStarted) {
    return (
      <div className="test-setup">
        <div className="container">
          <div className="setup-card">
            <h2>🎯 IELTS Mock Test</h2>
            <p>Savollar soni: {questionCount} ta, Vaqt: {Math.ceil(questionCount)} daqiqa</p>
            
            {errors.general && (
              <div className="validation-summary">
                <h4>⚠️ Xatolik</h4>
                <p>{errors.general}</p>
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="userName">Ismingizni kiriting:</label>
              <input
                type="text"
                id="userName"
                value={userName}
                onChange={(e) => {
                  setUserName(e.target.value);
                  if (errors.userName) {
                    setErrors(prev => ({ ...prev, userName: '' }));
                  }
                }}
                placeholder="Masalan: Aziz Karimov"
                className={`form-input ${errors.userName ? 'error' : ''}`}
                disabled={loading}
                maxLength={50}
              />
              {errors.userName && <div className="error-message">{errors.userName}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="questionCount">Savollar soni:</label>
              <select
                id="questionCount"
                value={questionCount}
                onChange={(e) => {
                  setQuestionCount(e.target.value);
                  if (errors.questionCount) {
                    setErrors(prev => ({ ...prev, questionCount: '' }));
                  }
                }}
                className={`form-select ${errors.questionCount ? 'error' : ''}`}
                disabled={loading}
              >
                <option value={5}>5 ta savol (5 daqiqa)</option>
                <option value={10}>10 ta savol (10 daqiqa)</option>
                <option value={15}>15 ta savol (15 daqiqa)</option>
                <option value={20}>20 ta savol (20 daqiqa)</option>
              </select>
              {errors.questionCount && <div className="error-message">{errors.questionCount}</div>}
            </div>

            <div className="test-rules">
              <h3>📋 Test Qoidalari:</h3>
              <ul>
                <li>{questionCount} ta savol, har biri uchun 4 ta variant</li>
                <li>Maksimal vaqt: {Math.ceil(questionCount)} daqiqa</li>
                <li>Bir marta yuborilgan javobni o'zgartirish mumkin emas</li>
                <li>Vaqt tugashi bilan test avtomatik yakunlanadi</li>
              </ul>
            </div>

            <button 
              className="btn btn-primary btn-large"
              onClick={startTest}
              disabled={loading}
              aria-label={loading ? 'Test yuklanmoqda' : 'Testni boshlash'}
            >
              {loading ? <LoadingSpinner size="small" /> : null}
              {loading ? 'Yuklanmoqda...' : '🚀 Testni Boshlash'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!testData || !testData.questions) {
    return <LoadingSpinner overlay message="Test yuklanmoqda..." />;
  }

  const currentQuestion = testData.questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = testData.questions.length;

  return (
    <div className="test-page">
      <div className="container">
        {errors.general && (
          <div className="validation-summary">
            <h4>⚠️ Xatolik</h4>
            <p>{errors.general}</p>
          </div>
        )}

        {/* Test Header */}
        <div className="test-header">
          <div className="test-info">
            <h2>IELTS Mock Test</h2>
            <p>Savol {currentQuestionIndex + 1} / {totalQuestions}</p>
          </div>
          <div className="test-timer">
            <div className={`timer ${timeLeft < 60 ? 'warning' : ''}`} aria-live="polite">
              ⏰ {formatTime(timeLeft)}
            </div>
            <div className="progress">
              Javoblangan: {answeredCount}/{totalQuestions}
            </div>
          </div>
        </div>

        {/* Question Navigation */}
        <div className="question-nav" role="tablist" aria-label="Savollar navigatsiyasi">
          {testData.questions.map((_, index) => (
            <button
              key={index}
              className={`nav-btn ${
                index === currentQuestionIndex ? 'current' : ''
              } ${
                answers[testData.questions[index].id] ? 'answered' : ''
              }`}
              onClick={() => goToQuestion(index)}
              role="tab"
              aria-selected={index === currentQuestionIndex}
              aria-label={`Savol ${index + 1}${answers[testData.questions[index].id] ? ' (javoblangan)' : ''}`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Current Question */}
        <div className="question-card" role="main">
          <div className="question-header">
            <h3>Savol {currentQuestionIndex + 1}</h3>
          </div>
          
          <div className="question-text">
            {currentQuestion.question_text}
          </div>

          <fieldset className="answer-options">
            <legend className="sr-only">Javob variantlarini tanlang</legend>
            {['A', 'B', 'C', 'D'].map(option => {
              const optionKey = `option_${option.toLowerCase()}`;
              const isSelected = answers[currentQuestion.id] === option;
              
              return (
                <label 
                  key={option} 
                  className={`option-label ${isSelected ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`question_${currentQuestion.id}`}
                    value={option}
                    checked={isSelected}
                    onChange={() => handleAnswerSelect(currentQuestion.id, option)}
                    aria-describedby={`option_${option}_text`}
                  />
                  <span className="option-letter" aria-hidden="true">{option}</span>
                  <span 
                    className="option-text" 
                    id={`option_${option}_text`}
                  >
                    {currentQuestion[optionKey]}
                  </span>
                </label>
              );
            })}
          </fieldset>
        </div>

        {/* Navigation Buttons */}
        <div className="question-controls">
          <button 
            className="btn btn-secondary"
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
            aria-label="Oldingi savolga o'tish"
          >
            ← Oldingi
          </button>
          
          <button 
            className="btn btn-secondary"
            onClick={nextQuestion}
            disabled={currentQuestionIndex === totalQuestions - 1}
            aria-label="Keyingi savolga o'tish"
          >
            Keyingi →
          </button>
          
          <button 
            className="btn btn-danger"
            onClick={handleSubmitTest}
            disabled={submitting}
            aria-label={submitting ? 'Test yuborilmoqda' : 'Testni yakunlash'}
          >
            {submitting ? <LoadingSpinner size="small" /> : null}
            {submitting ? 'Yuborilmoqda...' : '✅ Testni Yakunlash'}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar" role="progressbar" aria-valuenow={answeredCount} aria-valuemax={totalQuestions} aria-label="Test jarayoni">
          <div 
            className="progress-fill"
            style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;