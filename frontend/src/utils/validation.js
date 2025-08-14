// Form validation utilities

export const validateQuestion = (questionData) => {
  const errors = {};

  // Question text validation
  if (!questionData.question_text?.trim()) {
    errors.question_text = 'Savol matni majburiy';
  } else if (questionData.question_text.trim().length < 10) {
    errors.question_text = 'Savol matni kamida 10 ta belgi bo\'lishi kerak';
  } else if (questionData.question_text.trim().length > 500) {
    errors.question_text = 'Savol matni 500 ta belgidan oshmasligi kerak';
  }

  // Options validation
  const options = ['option_a', 'option_b', 'option_c', 'option_d'];
  options.forEach(option => {
    if (!questionData[option]?.trim()) {
      errors[option] = `${option.slice(-1).toUpperCase()} variant majburiy`;
    } else if (questionData[option].trim().length < 1) {
      errors[option] = 'Variant bo\'sh bo\'lishi mumkin emas';
    } else if (questionData[option].trim().length > 200) {
      errors[option] = 'Variant 200 ta belgidan oshmasligi kerak';
    }
  });

  // Check for duplicate options
  const optionValues = options.map(opt => questionData[opt]?.trim().toLowerCase()).filter(Boolean);
  const uniqueOptions = [...new Set(optionValues)];
  if (optionValues.length !== uniqueOptions.length) {
    errors.duplicate_options = 'Variantlar bir xil bo\'lishi mumkin emas';
  }

  // Correct answer validation
  if (!['A', 'B', 'C', 'D'].includes(questionData.correct_answer)) {
    errors.correct_answer = 'To\'g\'ri javob A, B, C yoki D bo\'lishi kerak';
  }

  // Difficulty level validation
  if (!['easy', 'medium', 'hard'].includes(questionData.difficulty_level)) {
    errors.difficulty_level = 'Qiyinchilik darajasi noto\'g\'ri';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateUserName = (userName) => {
  const errors = {};

  if (!userName?.trim()) {
    errors.user_name = 'Ism majburiy';
  } else if (userName.trim().length < 2) {
    errors.user_name = 'Ism kamida 2 ta belgi bo\'lishi kerak';
  } else if (userName.trim().length > 50) {
    errors.user_name = 'Ism 50 ta belgidan oshmasligi kerak';
  } else if (!/^[a-zA-ZА-Яа-яЁё\s]+$/.test(userName.trim())) {
    errors.user_name = 'Ismda faqat harflar va bo\'shliq bo\'lishi mumkin';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateLoginData = (loginData) => {
  const errors = {};

  if (!loginData.username?.trim()) {
    errors.username = 'Foydalanuvchi nomi majburiy';
  } else if (loginData.username.trim().length < 3) {
    errors.username = 'Foydalanuvchi nomi kamida 3 ta belgi bo\'lishi kerak';
  }

  if (!loginData.password) {
    errors.password = 'Parol majburiy';
  } else if (loginData.password.length < 6) {
    errors.password = 'Parol kamida 6 ta belgi bo\'lishi kerak';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateQuestionCount = (count) => {
  const numCount = parseInt(count);
  
  if (isNaN(numCount)) {
    return { isValid: false, error: 'Savollar soni raqam bo\'lishi kerak' };
  }
  
  if (numCount < 1) {
    return { isValid: false, error: 'Kamida 1 ta savol bo\'lishi kerak' };
  }
  
  if (numCount > 50) {
    return { isValid: false, error: 'Maksimal 50 ta savol mumkin' };
  }
  
  return { isValid: true };
};

// Utility functions
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

export const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};