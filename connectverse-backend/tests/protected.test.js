const request = require('supertest');
const express = require('express');
const cors = require('cors');
const User = require('../models/User');

// Create Express app for testing
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', require('../routes/auth'));
app.use('/api/protected', require('../routes/protected'));

describe('Protected Endpoints', () => {
  let accessToken;
  let userId;
  let userData;

  beforeEach(async () => {
    // Create a test user and get access token before each test
    userData = {
      username: 'protectedtest',
      email: 'protected@example.com',
      password: 'ProtectedPassword123!',
      firstName: 'Protected',
      lastName: 'Test',
      bio: 'Test bio for protected routes'
    };

    const response = await request(app)
      .post('/api/auth/register')
      .send(userData);
    
    accessToken = response.body.tokens.accessToken;
    userId = response.body.user._id;
  });

  describe('GET /api/protected/profile', () => {
    test('should get user profile successfully with valid token', async () => {
      const response = await request(app)
        .get('/api/protected/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('username', userData.username);
      expect(response.body.user).toHaveProperty('email', userData.email.toLowerCase());
      expect(response.body.user).toHaveProperty('firstName', userData.firstName);
      expect(response.body.user).toHaveProperty('lastName', userData.lastName);
      expect(response.body.user).not.toHaveProperty('password');
    });

    test('should reject request without authorization header', async () => {
      const response = await request(app)
        .get('/api/protected/profile')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });

    test('should reject request with invalid token', async () => {
      const response = await request(app)
        .get('/api/protected/profile')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. Invalid token.');
    });

    test('should reject request with malformed authorization header', async () => {
      const response = await request(app)
        .get('/api/protected/profile')
        .set('Authorization', 'InvalidFormat')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });
  });

  describe('PUT /api/protected/profile', () => {
    test('should update profile successfully', async () => {
      const updateData = {
        firstName: 'UpdatedFirst',
        lastName: 'UpdatedLast',
        bio: 'Updated bio information'
      };

      const response = await request(app)
        .put('/api/protected/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Profile updated successfully');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('firstName', updateData.firstName);
      expect(response.body.user).toHaveProperty('lastName', updateData.lastName);
      expect(response.body.user).toHaveProperty('bio', updateData.bio);

      // Verify the update persisted in the database
      const updatedUser = await User.findById(userId);
      expect(updatedUser.firstName).toBe(updateData.firstName);
      expect(updatedUser.lastName).toBe(updateData.lastName);
      expect(updatedUser.bio).toBe(updateData.bio);
    });

    test('should reject profile update with invalid data', async () => {
      const invalidData = {
        firstName: 'Valid',
        lastName: 'Valid',
        bio: 'x'.repeat(501) // Bio too long (over 500 characters)
      };

      const response = await request(app)
        .put('/api/protected/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .send(invalidData)
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toContain('Bio cannot exceed 500 characters');
    });

    test('should reject profile update without authentication', async () => {
      const updateData = {
        firstName: 'NewFirst',
        lastName: 'NewLast'
      };

      const response = await request(app)
        .put('/api/protected/profile')
        .send(updateData)
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });

    test('should handle partial profile updates', async () => {
      const partialUpdate = {
        firstName: 'OnlyFirstName'
        // Not updating lastName or bio
      };

      const response = await request(app)
        .put('/api/protected/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .send(partialUpdate)
        .expect(200);

      expect(response.body.user).toHaveProperty('firstName', partialUpdate.firstName);
      expect(response.body.user).toHaveProperty('lastName', userData.lastName); // Should remain unchanged
    });
  });

  describe('GET /api/protected/users', () => {
    beforeEach(async () => {
      // Create multiple test users for pagination testing
      const users = [
        {
          username: 'user1',
          email: 'user1@example.com',
          password: 'Password123!',
          firstName: 'User',
          lastName: 'One'
        },
        {
          username: 'user2',
          email: 'user2@example.com',
          password: 'Password123!',
          firstName: 'User',
          lastName: 'Two'
        },
        {
          username: 'user3',
          email: 'user3@example.com',
          password: 'Password123!',
          firstName: 'User',
          lastName: 'Three'
        }
      ];

      for (const user of users) {
        await request(app)
          .post('/api/auth/register')
          .send(user);
      }
    });

    test('should get users list with default pagination', async () => {
      const response = await request(app)
        .get('/api/protected/users')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('users');
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('page');
      expect(response.body.pagination).toHaveProperty('total');
      expect(Array.isArray(response.body.users)).toBe(true);
      expect(response.body.users.length).toBeLessThanOrEqual(10); // Default limit

      // Verify users don't contain password
      response.body.users.forEach(user => {
        expect(user).not.toHaveProperty('password');
      });
    });

    test('should get users list with custom pagination', async () => {
      const response = await request(app)
        .get('/api/protected/users?page=1&limit=2')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body.users.length).toBeLessThanOrEqual(2);
      expect(response.body.pagination).toHaveProperty('page', 1);
    });

    test('should reject users request without authentication', async () => {
      const response = await request(app)
        .get('/api/protected/users')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });
  });

  describe('GET /api/protected/dashboard', () => {
    test('should get dashboard data successfully', async () => {
      const response = await request(app)
        .get('/api/protected/dashboard')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Dashboard data retrieved successfully');
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('stats');
      
      // Verify user data
      expect(response.body.user).toHaveProperty('username', userData.username);
      expect(response.body.user).not.toHaveProperty('password');
      
      // Verify stats structure
      expect(response.body.stats).toHaveProperty('accountCreated');
      expect(response.body.stats).toHaveProperty('lastLogin');
      expect(response.body.stats).toHaveProperty('profileCompletion');
      expect(typeof response.body.stats.profileCompletion).toBe('number');
    });

    test('should reject dashboard request without authentication', async () => {
      const response = await request(app)
        .get('/api/protected/dashboard')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. No token provided.');
    });

    test('should include correct user statistics', async () => {
      const response = await request(app)
        .get('/api/protected/dashboard')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      const stats = response.body.stats;
      expect(stats.profileCompletion).toBeGreaterThan(0);
      expect(stats.accountCreated).toBeTruthy();
      expect(new Date(stats.accountCreated)).toBeInstanceOf(Date);
    });
  });

  describe('Authentication Middleware Edge Cases', () => {
    test('should handle expired token gracefully', async () => {
      // Create a token with very short expiry
      const jwt = require('jsonwebtoken');
      const expiredToken = jwt.sign(
        { userId: userId },
        process.env.JWT_SECRET,
        { expiresIn: '1ms' } // Immediate expiry
      );

      // Wait a moment to ensure token is expired
      await new Promise(resolve => setTimeout(resolve, 10));

      const response = await request(app)
        .get('/api/protected/profile')
        .set('Authorization', `Bearer ${expiredToken}`)
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. Token expired.');
    });

    test('should handle token for non-existent user', async () => {
      // Create token with non-existent user ID
      const jwt = require('jsonwebtoken');
      const mongoose = require('mongoose');
      const fakeUserId = new mongoose.Types.ObjectId();
      const fakeToken = jwt.sign(
        { userId: fakeUserId },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );

      const response = await request(app)
        .get('/api/protected/profile')
        .set('Authorization', `Bearer ${fakeToken}`)
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. Invalid token or user not found.');
    });

    test('should handle malformed JWT token', async () => {
      const response = await request(app)
        .get('/api/protected/profile')
        .set('Authorization', 'Bearer not.a.valid.jwt')
        .expect(401);

      expect(response.body).toHaveProperty('message', 'Access denied. Invalid token.');
    });
  });
});