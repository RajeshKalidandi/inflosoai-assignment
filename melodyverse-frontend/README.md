# 🎵 MelodyVerse Frontend

A modern, responsive React application for the MelodyVerse music streaming platform, featuring secure user authentication, beautiful animations, and an intuitive user interface.

## 🌟 Features

### 🔐 Authentication & Security
- **Secure Login & Registration** with JWT authentication
- **Password Strength Validation** with real-time feedback
- **Remember Me Functionality** with localStorage persistence
- **Token Refresh Mechanism** for seamless user experience
- **Protected Route System** with automatic redirects

### 🎨 User Interface & Experience
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Modern Glass Morphism Design** with gradient backgrounds
- **Smooth Animations** powered by Framer Motion
- **Interactive Microinteractions** for enhanced user engagement
- **Toast Notifications** for real-time feedback
- **Loading States** with elegant spinners and transitions

### 🛡️ Form Management & Validation
- **Advanced Form Handling** with Formik
- **Comprehensive Validation** using Yup schemas
- **Real-time Error Display** with field-specific messages
- **Password Visibility Toggle** for better usability
- **Terms & Conditions** acceptance with proper links

## 🛠️ Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | React | 19.1.1 |
| **Styling** | Tailwind CSS | 3.4.17 |
| **Routing** | React Router DOM | 7.7.1 |
| **Forms** | Formik | 2.4.6 |
| **Validation** | Yup | 1.7.0 |
| **HTTP Client** | Axios | 1.11.0 |
| **Animations** | Framer Motion | 12.23.12 |
| **Notifications** | React Hot Toast | 2.5.2 |
| **Icons** | React Icons | 5.5.0 |
| **Testing** | React Testing Library | 16.3.0 |

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Running Connectverse Backend API

### Installation

1. **Clone and navigate to the frontend directory**
   ```bash
   cd melodyverse-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`

## 📱 Available Scripts

### Development
```bash
# Start development server
npm start

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

### Production
```bash
# Build for production
npm run build

# Serve production build locally
npx serve -s build
```

## 🎯 Usage Guide

### 🏠 **Home Page**
- **Landing page** with MelodyVerse branding
- **Navigation** to Sign In and Get Started
- **Feature showcase** with animated cards

### 🔑 **Login Page** (`/login`)
- **Single identifier field** (accepts username or email)
- **Password field** with visibility toggle
- **Remember Me checkbox** for session persistence
- **Form validation** with real-time error messages

### ✍️ **Registration Page** (`/register`)
- **Complete user registration** with all required fields
- **Password strength validation** with visual feedback
- **Terms & Conditions** acceptance requirement
- **Real-time field validation** as user types

### 🏛️ **Dashboard** (`/dashboard`)
- **Protected route** requiring authentication
- **User profile display** with personalized greeting
- **Dashboard statistics** and user information

## 🔗 API Integration

The frontend communicates with the Connectverse Backend API:

### Base URL
```
http://localhost:5001/api
```

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/refresh` - Token refresh
- `GET /auth/me` - Get current user profile

## 🏗️ Project Structure

```
melodyverse-frontend/
├── src/
│   ├── components/         # Reusable UI components
│   ├── context/           # React Context providers
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Application pages
│   ├── services/          # API and external services
│   ├── utils/             # Utility functions
│   └── App.js             # Main App component
├── public/                # Static assets
└── package.json           # Dependencies and scripts
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🚀 Deployment

```bash
# Create production build
npm run build

# Deploy build folder to your hosting service
```

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ for music lovers everywhere 🎵
