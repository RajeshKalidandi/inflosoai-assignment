const request = require('supertest');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('../models/User');

// Create Express app for testing
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', require('../routes/auth'));
app.use('/api/protected', require('../routes/protected'));

describe('Authentication Endpoints', () => {
  
  describe('POST /api/auth/register', () => {
    const validUserData = {
      username: 'testuser123',
      email: 'test@example.com',
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'User',
      bio: 'Test bio for registration'
    };

    test('should register a new user successfully', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send(validUserData)
        .expect(201);

      expect(response.body).toHaveProperty('message', 'User registered successfully');
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('tokens');
      
      // Check user data
      expect(response.body.user).toHaveProperty('username', validUserData.username);
      expect(response.body.user).toHaveProperty('email', validUserData.email.toLowerCase());
      expect(response.body.user).toHaveProperty('firstName', validUserData.firstName);
      expect(response.body.user).toHaveProperty('lastName', validUserData.lastName);
      expect(response.body.user).not.toHaveProperty('password'); // Password should not be returned
      
      // Check tokens
      expect(response.body.tokens).toHaveProperty('accessToken');
      expect(response.body.tokens).toHaveProperty('refreshToken');
      expect(response.body.tokens).toHaveProperty('expiresIn');

      // Verify user was created in database
      const savedUser = await User.findOne({ email: validUserData.email.toLowerCase() });
      expect(savedUser).toBeTruthy();
      expect(savedUser.username).toBe(validUserData.username);
    });

    test('should reject registration with missing required fields', async () => {
      const invalidData = {
        username: 'testuser',
        // Missing email, password, firstName, lastName
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('errors');
      expect(Array.isArray(response.body.errors)).toBe(true);
    });

    test('should reject registration with invalid email format', async () => {
      const invalidData = {
        ...validUserData,
        email: 'invalid-email-format'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('errors');
      expect(response.body.errors.some(error => 
        error.toLowerCase().includes('email')
      )).toBe(true);
    });

    test('should reject registration with weak password', async () => {
      const invalidData = {
        ...validUserData,
        password: '123456' // Too weak
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('errors');
      expect(response.body.errors.some(error => 
        error.toLowerCase().includes('password')
      )).toBe(true);
    });

    test('should reject registration with duplicate username', async () => {
      // Create first user
      await request(app)
        .post('/api/auth/register')
        .send(validUserData)
        .expect(201);

      // Try to create user with same username
      const duplicateData = {
        ...validUserData,
        email: 'different@example.com'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(duplicateData)
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(response.body.message.toLowerCase()).toContain('username');
    });

    test('should reject registration with duplicate email', async () => {
      // Create first user
      await request(app)
        .post('/api/auth/register')
        .send(validUserData)
        .expect(201);

      // Try to create user with same email
      const duplicateData = {
        ...validUserData,
        username: 'differentuser'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(duplicateData)
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(response.body.message.toLowerCase()).toContain('email');
    });
  });

  describe('POST /api/auth/login', () => {
    const userData = {
      username: 'testlogin',
      email: 'login@example.com',
      password: 'LoginPassword123!',
      firstName: 'Login',
      lastName: 'Test'
    };

    beforeEach(async () => {
      // Create a test user before each login test
      await request(app)
        .post('/api/auth/register')
        .send(userData);
    });

    test('should login with username successfully', async () => {
      const loginData = {
        identifier: userData.username,
        password: userData.password
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Login successful');
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('tokens');
      
      // Check user data
      expect(response.body.user).toHaveProperty('username', userData.username);
      expect(response.body.user).not.toHaveProperty('password');
      
      // Check tokens
      expect(response.body.tokens).toHaveProperty('accessToken');
      expect(response.body.tokens).toHaveProperty('refreshToken');
    });

    test('should login with email successfully', async () => {
      const loginData = {
        identifier: userData.email,
        password: userData.password
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Login successful');
      expect(response.body.user).toHaveProperty('email', userData.email.toLowerCase());
    });

    test('should reject login with invalid credentials', async () => {
      const loginData = {
        identifier: userData.username,
        password: 'wrongpassword'
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(401);

      expect(response.body).toHaveProperty('message');
      expect(response.body.message.toLowerCase()).toContain('invalid');
    });

    test('should reject login with non-existent user', async () => {
      const loginData = {
        identifier: 'nonexistentuser',
        password: userData.password
      };

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(401);

      expect(response.body).toHaveProperty('message');
    });

    test('should reject login with missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          // Missing identifier and password
        })
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('POST /api/auth/refresh', () => {
    let refreshToken;

    beforeEach(async () => {
      // Register and get refresh token
      const userData = {
        username: 'refreshtest',
        email: 'refresh@example.com',
        password: 'RefreshPassword123!',
        firstName: 'Refresh',
        lastName: 'Test'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);
      
      refreshToken = response.body.tokens.refreshToken;
    });

    test('should refresh tokens successfully', async () => {
      const response = await request(app)
        .post('/api/auth/refresh')
        .send({ refreshToken })
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Tokens refreshed successfully');
      expect(response.body).toHaveProperty('tokens');
      expect(response.body.tokens).toHaveProperty('accessToken');
      expect(response.body.tokens).toHaveProperty('refreshToken');
      
      // New tokens should be valid (they may or may not be different due to timing)
      expect(response.body.tokens.refreshToken).toBeTruthy();
      expect(response.body.tokens.accessToken).toBeTruthy();
    });

    test('should reject refresh with invalid token', async () => {
      const response = await request(app)
        .post('/api/auth/refresh')
        .send({ refreshToken: 'invalid-token' })
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Invalid refresh token');
    });

    test('should reject refresh with missing token', async () => {
      const response = await request(app)
        .post('/api/auth/refresh')
        .send({})
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Refresh token is required');
    });
  });

  describe('GET /api/auth/me', () => {
    let accessToken;
    let userData;

    beforeEach(async () => {
      userData = {
        username: 'profiletest',
        email: 'profile@example.com',
        password: 'ProfilePassword123!',
        firstName: 'Profile',
        lastName: 'Test'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);
      
      accessToken = response.body.tokens.accessToken;
    });

    test('should get current user profile successfully', async () => {
      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('username', userData.username);
      expect(response.body.user).toHaveProperty('email', userData.email.toLowerCase());
      expect(response.body.user).not.toHaveProperty('password');
    });

    test('should reject request without token', async () => {
      const response = await request(app)
        .get('/api/auth/me')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });

    test('should reject request with invalid token', async () => {
      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. Invalid token.');
    });
  });

  describe('PUT /api/auth/change-password', () => {
    let accessToken;
    const originalPassword = 'OriginalPassword123!';
    const newPassword = 'NewPassword456!';

    beforeEach(async () => {
      const userData = {
        username: 'passwordtest',
        email: 'password@example.com',
        password: originalPassword,
        firstName: 'Password',
        lastName: 'Test'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);
      
      accessToken = response.body.tokens.accessToken;
    });

    test('should change password successfully', async () => {
      const response = await request(app)
        .put('/api/auth/change-password')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          currentPassword: originalPassword,
          newPassword: newPassword
        })
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Password changed successfully');

      // Verify can login with new password
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          identifier: 'passwordtest',
          password: newPassword
        })
        .expect(200);

      expect(loginResponse.body).toHaveProperty('message', 'Login successful');
    });

    test('should reject password change with wrong current password', async () => {
      const response = await request(app)
        .put('/api/auth/change-password')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          currentPassword: 'wrongpassword',
          newPassword: newPassword
        })
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    test('should reject password change without authentication', async () => {
      const response = await request(app)
        .put('/api/auth/change-password')
        .send({
          currentPassword: originalPassword,
          newPassword: newPassword
        })
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });
  });
});