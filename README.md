# USMLE Prep Platform

A comprehensive web-based platform for USMLE (United States Medical Licensing Examination) preparation featuring AI-powered tutoring, practice quizzes, and subscription-based access.

## 🚀 Features

- **Interactive Practice Quizzes**: High-yield USMLE questions with detailed explanations
- **AI-Powered Tutor**: Personalized learning assistance using OpenAI integration
- **User Authentication**: Secure login with Google OAuth and JWT tokens
- **Subscription Management**: Stripe-powered payment processing for premium content
- **Progress Tracking**: Monitor your learning journey and performance analytics
- **Responsive Design**: Modern UI built with React and Tailwind CSS

## 🏗️ Project Structure

```
usmle-prep-platform/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   └── config/         # Configuration files
│   └── package.json
├── frontend/               # React/Next.js frontend
│   ├── app/
│   │   ├── _components/    # Reusable components
│   │   ├── _hooks/        # Custom React hooks
│   │   ├── _lib/          # Utility functions
│   │   ├── api/           # API integration
│   │   └── pages/         # Application pages
│   └── package.json
└── database/
    └── schema.sql         # Database schema
```

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **JWT** for authentication
- **Passport.js** for OAuth
- **Stripe** for payments
- **OpenAI API** for AI tutoring

### Frontend
- **React/Next.js**
- **TypeScript**
- **Tailwind CSS** for styling
- **Modern React patterns** with hooks

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- Stripe account (for payments)
- OpenAI API key (for AI features)
- Google OAuth credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd usmle-prep-platform
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**
   
   Copy the `.env.example` files and update with your credentials:
   ```bash
   # Backend environment (.env)
   PORT=5000
   DB_NAME=usmle_prep
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password
   DB_HOST=localhost
   DB_PORT=5432
   JWT_SECRET=your-super-secret-jwt-key
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   STRIPE_SECRET_KEY=sk_test_your_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   OPENAI_API_KEY=your_openai_api_key
   ```

5. **Set up the database**
   ```bash
   # Create PostgreSQL database
   createdb usmle_prep
   
   # Run the schema
   psql -d usmle_prep -f database/schema.sql
   ```

6. **Start the development servers**
   
   Backend:
   ```bash
   cd backend
   npm run dev
   ```
   
   Frontend:
   ```bash
   cd frontend
   npm run dev
   ```

The backend will run on `http://localhost:5000` and the frontend on `http://localhost:3000`.

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/google` - Google OAuth login

### Quiz Endpoints
- `GET /api/quizzes` - Get available quizzes
- `POST /api/quizzes` - Create new quiz
- `GET /api/quizzes/:id` - Get specific quiz
- `POST /api/quizzes/:id/submit` - Submit quiz answers

### Tutor Endpoints
- `POST /api/tutor/ask` - Ask AI tutor a question
- `GET /api/tutor/history` - Get chat history

### Subscription Endpoints
- `POST /api/subscriptions/create` - Create subscription
- `GET /api/subscriptions/status` - Check subscription status

## 🔒 Environment Variables

Make sure to set up all required environment variables in your `.env` file:

- `PORT`: Backend server port (default: 5000)
- `DB_*`: PostgreSQL database configuration
- `JWT_SECRET`: Secret key for JWT tokens
- `GOOGLE_CLIENT_ID/SECRET`: Google OAuth credentials
- `STRIPE_SECRET_KEY/WEBHOOK_SECRET`: Stripe payment integration
- `OPENAI_API_KEY`: OpenAI API for AI tutoring features

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set up production environment variables
2. Deploy to your preferred platform (Heroku, AWS, etc.)
3. Set up production PostgreSQL database
4. Configure domain and SSL

### Frontend Deployment
1. Build the production version
   ```bash
   npm run build
   ```
2. Deploy to Vercel, Netlify, or your preferred hosting platform

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

If you have any questions or need help with setup, please open an issue or contact the development team.

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Peer-to-peer study groups
- [ ] Video explanations for questions
- [ ] Offline mode support
- [ ] Multi-language support

---

**Happy studying! 📚 Good luck with your USMLE preparation! 🩺**