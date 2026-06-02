# 🎓 IELTS Mock Test Platform

A comprehensive web-based platform for practicing IELTS (International English Language Testing System) mock tests. This project provides an interactive environment for test-takers to practice under realistic exam conditions and receive detailed performance analytics.

## ✨ Features

- **Interactive Mock Tests**: Full-length IELTS mock tests with realistic exam formats
- **User Authentication**: Secure user registration and login with JWT tokens
- **Progress Tracking**: Monitor your practice performance and improvement over time
- **Detailed Analytics**: Get insights into your strengths and areas for improvement
- **Practice Modules**: Separate modules for Listening, Reading, Writing, and Speaking
- **Timed Assessments**: Take tests under real exam time constraints
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🏗️ Project Structure

```
ielts-mock-platform/
├── frontend/                 # React-based frontend application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── styles/         # CSS stylesheets
│   │   └── App.js          # Main application component
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── backend/                 # Node.js/Express backend API
│   ├── routes/             # API route handlers
│   ├── controllers/        # Business logic
│   ├── models/             # Database models
│   ├── middleware/         # Express middleware
│   ├── server.js           # Main server entry point
│   └── package.json        # Backend dependencies
├── database/               # Database configuration
│   ├── schema.sql          # Database schema
│   └── seeds/              # Sample data
└── documentation/
    └── DEPLOYMENT_GUIDE.md # Deployment instructions
```

## 🛠️ Technology Stack

### Frontend
- **React 18.2.0** - UI library for building interactive components
- **Axios** - HTTP client for API communication
- **React Scripts** - Build and development tooling
- **CSS3** - Modern styling

### Backend
- **Node.js** (16.0.0+) - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **JWT** - Secure authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing

### Database
- **PostgreSQL** - Reliable and scalable database

### Development Tools
- **Nodemon** - Auto-reload development server
- **ESLint** - Code quality and style checking
- **Prettier** - Code formatting

## 📋 Language Composition

- **JavaScript**: 77.1% - Primary language for frontend and backend
- **CSS**: 22.5% - Styling and layout
- **HTML**: 0.4% - Markup

## 🚀 Getting Started

### Prerequisites

- Node.js version 16.0.0 or higher
- npm or yarn package manager
- PostgreSQL database

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/akobirbarotovdev/ielts-mock-platform.git
cd ielts-mock-platform
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with your configuration
cat > .env << EOF
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ielts_mock_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
JWT_SECRET=your_secret_key
PORT=5000
EOF

# Start the backend server
npm run dev
```

The backend API will be available at `http://localhost:5000`

#### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend application will automatically open at `http://localhost:3000`

### Database Setup

```bash
# Navigate to the database directory
cd database

# Create the database and run schema setup
psql -U your_db_user -d ielts_mock_db -f schema.sql
```

## 📝 Available Scripts

### Backend Scripts

```bash
# Start production server
npm start

# Start development server with auto-reload
npm run dev

# Run tests
npm test

# Setup database schema
npm run db:setup
```

### Frontend Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject configuration (be careful!)
npm run eject

# Analyze bundle size
npm run analyze

# Run linter
npm run lint

# Format code with Prettier
npm run format
```

## 🔐 Authentication

The platform uses JWT (JSON Web Tokens) for secure user authentication:

1. Users register with their email and password
2. Password is securely hashed using bcryptjs
3. JWT token is issued upon successful login
4. Token is included in subsequent API requests
5. Token expiration and refresh mechanisms for security

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh token

### Tests
- `GET /api/tests` - Get all available tests
- `GET /api/tests/:id` - Get specific test details
- `POST /api/tests/:id/start` - Start a test
- `POST /api/tests/:id/submit` - Submit test answers

### User Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/progress` - Get learning progress

### Results
- `GET /api/results` - Get all test results
- `GET /api/results/:id` - Get specific result details
- `GET /api/results/:id/analytics` - Get detailed analytics

## 🌐 Deployment

### Frontend Deployment

```bash
# Build optimized production bundle
npm run build

# Deploy the build directory to your hosting service
# (Netlify, Vercel, GitHub Pages, AWS S3, etc.)
```

### Backend Deployment

The application can be deployed on:
- Heroku
- AWS EC2
- DigitalOcean
- Google Cloud Platform
- Azure

See `DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

## 🧪 Testing

### Frontend Testing

```bash
npm test
```

### Backend Testing

```bash
npm test
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

Created by [akobirbarotovdev](https://github.com/akobirbarotovdev)

## 🙋 Support

For support, email us or open an issue on the GitHub repository.

## 📚 Additional Resources

- [IELTS Official Website](https://www.ielts.org/)
- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 🔄 Project Status

Active development - New features and improvements are regularly added.

---

**Last Updated**: August 2025

Happy learning! 🎉
