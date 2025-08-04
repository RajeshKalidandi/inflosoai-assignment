# Connectverse Backend API

A secure Node.js API for the Connectverse social media platform, featuring user registration, authentication, and JWT-based authorization.

## 🚀 Features

- **Secure User Registration & Authentication**
- **JWT-based Authorization** with access and refresh tokens
- **Password Security** with bcrypt hashing and strength validation
- **Account Security** with login attempt limiting and account locking
- **Rate Limiting** to prevent abuse
- **Input Validation & Sanitization**
- **MongoDB Integration** with Mongoose ODM
- **RESTful API Design**
- **Comprehensive Error Handling**

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🛠️ Installation & Setup

1. **Clone and navigate to the project**
   ```bash
   cd connectverse-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit the .env file with your configuration
   nano .env
   ```

4. **Configure your `.env` file**
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/connectverse
   
   # JWT Configuration (CHANGE THESE IN PRODUCTION!)
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   REFRESH_TOKEN_EXPIRES_IN=30d
   
   # Frontend Configuration
   FRONTEND_URL=http://localhost:3000
   ```

5. **Start MongoDB**
   ```bash
   # For macOS with Homebrew
   brew services start mongodb-community
   
   # For Ubuntu/Debian
   sudo systemctl start mongod
   
   # For Windows
   net start MongoDB
   ```

6. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

The API server will start on `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Software developer passionate about technology"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "...",
    "username": "johndoe",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "bio": "Software developer passionate about technology",
    "isVerified": false,
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  "tokens": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "7d"
  }
}
```

#### 2. Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "identifier": "johndoe", // username or email
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "_id": "...",
    "username": "johndoe",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "lastLogin": "2024-01-01T00:00:00.000Z"
  },
  "tokens": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "7d"
  }
}
```

#### 3. Refresh Token
```http
POST /api/auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 4. Get Current User
```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

#### 5. Change Password
```http
PUT /api/auth/change-password
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewSecurePass456!"
}
```

#### 6. Logout
```http
POST /api/auth/logout
Authorization: Bearer <access_token>
```

#### 7. Validate Token
```http
GET /api/auth/validate
Authorization: Bearer <access_token>
```

### Protected Endpoints (Require Authentication)

#### 1. Get User Profile
```http
GET /api/protected/profile
Authorization: Bearer <access_token>
```

#### 2. Update Profile
```http
PUT /api/protected/profile
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "bio": "Updated bio information"
}
```

#### 3. Get Users List
```http
GET /api/protected/users?page=1&limit=10
Authorization: Bearer <access_token>
```

#### 4. Get Dashboard Data
```http
GET /api/protected/dashboard
Authorization: Bearer <access_token>
```

### Utility Endpoints

#### Health Check
```http
GET /api/health
```

## 🔒 Security Features

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%*?&)
- Cannot be common passwords

### Account Security
- **Rate Limiting**: 5 attempts per 15 minutes for sensitive operations
- **Account Locking**: Account locked for 2 hours after 5 failed login attempts
- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Security**: Tokens include issuer and audience claims

### Input Validation
- All user inputs are validated and sanitized
- Email format validation
- Username format validation (alphanumeric + underscores only)
- XSS prevention through HTML tag removal

## 🔧 Testing the API

### Using cURL

**Register a new user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "TestPass123!",
    "firstName": "Test",
    "lastName": "User"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "testuser",
    "password": "TestPass123!"
  }'
```

**Access protected route:**
```bash
curl -X GET http://localhost:5000/api/protected/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

### Using Postman

1. Import the API endpoints into Postman
2. Set up an environment variable for `base_url`: `http://localhost:5000/api`
3. For protected routes, add the Authorization header: `Bearer {{access_token}}`

## 🧪 Unit Testing

The backend includes comprehensive unit tests for all API endpoints, middleware, and models.

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm test auth.test.js

# Run tests with verbose output
npm test -- --verbose
```

### Test Structure
```
connectverse-backend/
├── tests/
│   ├── setup.js           # Test setup and configuration
│   ├── auth.test.js       # Authentication endpoint tests (18 tests)
│   ├── protected.test.js  # Protected route tests (13 tests)
│   └── user.test.js       # User model tests (36 tests)
├── models/
├── routes/
├── middleware/
└── package.json
```

### Testing Libraries Used
- **Jest** - Testing framework
- **Supertest** - HTTP endpoint testing
- **MongoDB Memory Server** - In-memory database for tests

### Test Database
Tests use an in-memory MongoDB instance that:
- Starts fresh for each test suite
- Automatically cleans up after each test
- Doesn't require external database setup
- Ensures test isolation and reliability

### What's Tested
- **Authentication Endpoints**: Registration, login, token refresh, logout
- **Protected Routes**: Profile management, user listing, dashboard
- **User Model**: Password hashing, validation, static methods
- **Middleware**: JWT authentication, rate limiting, validation
- **Edge Cases**: Token expiry, malformed requests, error handling

### Test Coverage
Current test coverage:
- **67 total tests** - All passing ✅
- **Authentication endpoints** - Complete coverage
- **Protected routes** - Complete coverage
- **User model logic** - Complete coverage
- **Error handling** - Complete coverage

### Test Environment Variables
Tests automatically use test-specific environment variables:
- `NODE_ENV=test`
- In-memory MongoDB
- Reduced bcrypt rounds for faster tests
- Mock JWT secrets

### Running Specific Test Suites
```bash
# Test authentication endpoints only
npm test auth.test.js

# Test protected routes only
npm test protected.test.js

# Test user model only
npm test user.test.js
```

## 📁 Project Structure

```
connectverse-backend/
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   └── validation.js    # Input validation middleware
├── models/
│   └── User.js          # User model with Mongoose
├── routes/
│   ├── auth.js          # Authentication routes
│   └── protected.js     # Protected routes examples
├── node_modules/
├── env.example          # Environment variables template
├── package.json
├── README.md
└── server.js           # Main server file
```

## 🐛 Error Handling

The API provides consistent error responses:

```json
{
  "message": "Error description",
  "errors": ["Specific error details"] // For validation errors
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `423` - Locked (account temporarily locked)
- `429` - Too Many Requests (rate limited)
- `500` - Internal Server Error

## 🚀 Production Deployment

1. **Set secure environment variables**
2. **Use a strong JWT secret**
3. **Enable HTTPS**
4. **Set up MongoDB with authentication**
5. **Configure proper CORS origins**
6. **Set up monitoring and logging**
7. **Use a process manager like PM2**

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.