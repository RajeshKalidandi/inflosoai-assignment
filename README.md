# 🎵 MelodyVerse - Full Stack Music Platform

A modern full-stack web application built with React.js, Node.js, and JWT authentication. This project implements secure user authentication with a beautiful, responsive UI for a fictional music streaming platform.

## 📁 Project Structure

```
inflosoai-assignment/
├── connectverse-backend/          # Node.js API Backend
│   ├── middleware/               # Authentication & validation middleware
│   ├── models/                  # MongoDB models
│   ├── routes/                  # API routes
│   └── server.js               # Main server file
├── melodyverse-frontend/         # React.js Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/             # Page components
│   │   ├── context/           # React context (Auth)
│   │   ├── services/          # API services
│   │   ├── utils/             # Utility functions
│   │   └── hooks/             # Custom React hooks
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### 1. Clone the Repository

```bash
git clone <repository-url>
cd inflosoai-assignment
```

### 2. Setup Backend (Connectverse API)

```bash
cd connectverse-backend

# Install dependencies
npm install

# Create environment file
cp env.example .env

# Edit .env with your MongoDB URI and JWT secret
# Start the server
npm start
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend (MelodyVerse UI)

```bash
cd melodyverse-frontend

# Install dependencies  
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000`

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `connectverse-backend` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/connectverse
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_EXPIRES_IN=30d
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables

Create a `.env` file in the `melodyverse-frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=MelodyVerse
```

## 📊 API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /register` - Register a new user
- `POST /login` - Login user
- `POST /logout` - Logout user
- `POST /refresh` - Refresh access token
- `GET /me` - Get current user profile
- `PUT /change-password` - Change user password
- `GET /validate` - Validate token

### Protected Routes (`/api/protected`)

- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile  
- `GET /dashboard` - Get dashboard data
- `GET /users` - Get users list (paginated)

### Health Check

- `GET /api/health` - API health check

## 🎨 Features

### ✅ Implemented Features

**Backend (Connectverse API):**
- ✅ User registration with validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ Input validation and sanitization
- ✅ Rate limiting for brute force protection
- ✅ Account locking after failed attempts
- ✅ Refresh token mechanism
- ✅ Protected routes with middleware
- ✅ Error handling and logging
- ✅ MongoDB integration with Mongoose

**Frontend (MelodyVerse UI):**
- ✅ Modern, responsive design with Tailwind CSS
- ✅ Login page with validation
- ✅ Signup page with comprehensive validation
- ✅ Dashboard with user profile
- ✅ Form validation with Formik + Yup
- ✅ Authentication context and state management
- ✅ Protected and public route handling
- ✅ Beautiful animations with Framer Motion
- ✅ Toast notifications
- ✅ Password visibility toggle
- ✅ Remember me functionality
- ✅ Responsive design (mobile-first)

### 🎯 Bonus Features Implemented

- ✅ **Password Strength Validation** - Complex password requirements
- ✅ **Rate Limiting** - Protection against brute force attacks
- ✅ **Account Locking** - Temporary account lock after failed attempts
- ✅ **Refresh Tokens** - Automatic token refresh mechanism
- ✅ **Password Visibility Toggle** - Eye icon to show/hide password
- ✅ **Animations** - Smooth micro-interactions with Framer Motion
- ✅ **Accessibility** - ARIA labels, keyboard navigation, focus management
- ✅ **Responsive Design** - Works perfectly on all device sizes
- ✅ **Glass Morphism UI** - Modern glassmorphism design elements

## 🎨 Design System

### Color Palette
- **Primary**: Purple gradient (#667eea to #764ba2)
- **Secondary**: Blue shades for accents
- **Background**: Gradient overlays with glassmorphism effects

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: Responsive typography scale

### Components
- Reusable UI components (Button, Input, Checkbox)
- Consistent spacing and animations
- Mobile-first responsive design

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure access and refresh tokens
- **Input Validation**: Server-side and client-side validation
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Secure cross-origin requests
- **XSS Protection**: Input sanitization
- **Security Headers**: X-Content-Type-Options, X-Frame-Options

## 📱 Testing the Application

1. **Start both servers** (backend on :5000, frontend on :3000)
2. **Visit** `http://localhost:3000`
3. **Sign up** for a new account with:
   - Valid email format
   - Strong password (8+ chars, uppercase, lowercase, number, special char)
   - Accept terms and conditions
4. **Login** with your credentials
5. **Explore** the dashboard and profile features

### Test Credentials

You can register any new account, or test with these features:
- Username/email login support
- Password strength validation
- Form validation errors
- Remember me functionality
- Responsive design on different screen sizes

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Network errors**: Graceful fallbacks and retry mechanisms
- **Validation errors**: Clear, user-friendly error messages
- **Authentication errors**: Proper redirect and token refresh
- **Server errors**: Fallback UI and error boundaries

## 📝 Development Notes

### Code Quality
- ES6+ JavaScript features
- React hooks and functional components
- Modular component architecture
- Consistent code formatting
- Comprehensive error boundaries

### Performance
- Lazy loading and code splitting ready
- Optimized bundle size
- Efficient re-renders with proper memoization
- Image optimization ready

## 🔄 Future Enhancements

- Email verification system
- Password reset flow
- Social media login (Google, Facebook)
- Two-factor authentication
- Profile picture upload
- Admin dashboard
- Unit and integration tests
- Docker containerization

## 📞 Support

For any issues or questions:
1. Check the console for error messages
2. Verify MongoDB is running
3. Ensure all environment variables are set
4. Check network connectivity between frontend and backend

## 📜 License

This project is for demonstration purposes as part of a technical assignment.

---

**Built with ❤️ for the MelodyVerse music community** 🎵