const User = require('../models/User');
const bcrypt = require('bcrypt');

describe('User Model', () => {

  describe('User Creation and Validation', () => {
    const validUserData = {
      username: 'testuser123',
      email: 'test@example.com',
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'User',
      bio: 'Test bio'
    };

    test('should create a user with valid data', async () => {
      const user = new User(validUserData);
      const savedUser = await user.save();

      expect(savedUser._id).toBeDefined();
      expect(savedUser.username).toBe(validUserData.username);
      expect(savedUser.email).toBe(validUserData.email.toLowerCase());
      expect(savedUser.firstName).toBe(validUserData.firstName);
      expect(savedUser.lastName).toBe(validUserData.lastName);
      expect(savedUser.bio).toBe(validUserData.bio);
      expect(savedUser.isActive).toBe(true);
      expect(savedUser.isVerified).toBe(false);
      expect(savedUser.loginAttempts).toBe(0);
      expect(savedUser.createdAt).toBeDefined();
      expect(savedUser.updatedAt).toBeDefined();
    });

    test('should hash password before saving', async () => {
      const user = new User(validUserData);
      const savedUser = await user.save();

      // Password should be hashed, not plain text
      expect(savedUser.password).not.toBe(validUserData.password);
      expect(savedUser.password.length).toBeGreaterThan(50); // bcrypt hashes are long
      
      // Should be able to verify the password
      const isValid = await bcrypt.compare(validUserData.password, savedUser.password);
      expect(isValid).toBe(true);
    });

    test('should convert email to lowercase', async () => {
      const userDataWithUppercaseEmail = {
        ...validUserData,
        email: 'TEST@EXAMPLE.COM'
      };

      const user = new User(userDataWithUppercaseEmail);
      const savedUser = await user.save();

      expect(savedUser.email).toBe('test@example.com');
    });

    test('should set default values correctly', async () => {
      const minimalUserData = {
        username: 'minimaluser',
        email: 'minimal@example.com',
        password: 'MinimalPassword123!',
        firstName: 'Minimal',
        lastName: 'User'
      };

      const user = new User(minimalUserData);
      const savedUser = await user.save();

      expect(savedUser.bio).toBe('');
      expect(savedUser.isActive).toBe(true);
      expect(savedUser.isVerified).toBe(false);
      expect(savedUser.loginAttempts).toBe(0);
      expect(savedUser.profilePicture).toBe(null);
    });

    test('should require all mandatory fields', async () => {
      const incompleteData = {
        username: 'testuser',
        // Missing email, password, firstName, lastName
      };

      const user = new User(incompleteData);
      
      await expect(user.save()).rejects.toThrow();
    });

    test('should validate email format', async () => {
      const invalidEmailData = {
        ...validUserData,
        email: 'invalid-email-format'
      };

      const user = new User(invalidEmailData);
      
      await expect(user.save()).rejects.toThrow();
    });

    test('should validate username format', async () => {
      const invalidUsernameData = {
        ...validUserData,
        username: 'invalid username!' // Contains spaces and special chars
      };

      const user = new User(invalidUsernameData);
      
      await expect(user.save()).rejects.toThrow();
    });

    test('should enforce unique username', async () => {
      // Create first user
      const user1 = new User(validUserData);
      await user1.save();

      // Try to create second user with same username
      const duplicateUsernameData = {
        ...validUserData,
        email: 'different@example.com'
      };

      const user2 = new User(duplicateUsernameData);
      
      await expect(user2.save()).rejects.toThrow();
    });

    test('should enforce unique email', async () => {
      // Create first user
      const user1 = new User(validUserData);
      await user1.save();

      // Try to create second user with same email
      const duplicateEmailData = {
        ...validUserData,
        username: 'differentuser'
      };

      const user2 = new User(duplicateEmailData);
      
      await expect(user2.save()).rejects.toThrow();
    });
  });

  describe('Password Handling', () => {
    test('should accept any password in User model (validation happens in middleware)', async () => {
      const userData = {
        username: 'passwordtest',
        email: 'passwordtest@example.com',
        password: 'anypassword', // User model doesn't validate password complexity
        firstName: 'Test',
        lastName: 'User'
      };

      const user = new User(userData);
      const savedUser = await user.save();
      expect(savedUser._id).toBeDefined();
      expect(savedUser.password).not.toBe(userData.password); // Should be hashed
    });

    test('should require password field', async () => {
      const userData = {
        username: 'nopasstest',
        email: 'nopasstest@example.com',
        // Missing password
        firstName: 'Test',
        lastName: 'User'
      };

      const user = new User(userData);
      await expect(user.save()).rejects.toThrow();
    });
  });

  describe('Static Methods', () => {
    const userData = {
      username: 'statictest',
      email: 'static@example.com',
      password: 'StaticPassword123!',
      firstName: 'Static',
      lastName: 'Test'
    };

    beforeEach(async () => {
      // Create a test user for static method tests
      const user = new User(userData);
      await user.save();
    });

    describe('findByCredentials', () => {
      test('should find user by username and validate password', async () => {
        const user = await User.findByCredentials(userData.username, userData.password);
        
        expect(user).toBeTruthy();
        expect(user.username).toBe(userData.username);
        expect(user.email).toBe(userData.email.toLowerCase());
      });

      test('should find user by email and validate password', async () => {
        const user = await User.findByCredentials(userData.email, userData.password);
        
        expect(user).toBeTruthy();
        expect(user.username).toBe(userData.username);
        expect(user.email).toBe(userData.email.toLowerCase());
      });

      test('should throw error for invalid username', async () => {
        await expect(
          User.findByCredentials('nonexistentuser', userData.password)
        ).rejects.toThrow('Invalid login credentials');
      });

      test('should throw error for invalid password', async () => {
        await expect(
          User.findByCredentials(userData.username, 'wrongpassword')
        ).rejects.toThrow('Invalid login credentials');
      });

      test('should handle account locking after multiple failed attempts', async () => {
        const user = await User.findOne({ username: userData.username });
        
        // Simulate multiple failed login attempts
        user.loginAttempts = 5;
        user.lockUntil = Date.now() + (2 * 60 * 60 * 1000); // Lock for 2 hours
        await user.save();

        await expect(
          User.findByCredentials(userData.username, userData.password)
        ).rejects.toThrow('Account is temporarily locked');
      });

      test('should reset login attempts on successful login', async () => {
        const user = await User.findOne({ username: userData.username });
        
        // Set some failed attempts
        user.loginAttempts = 3;
        await user.save();

        // Successful login should reset attempts (via comparePassword method)
        const authenticatedUser = await User.findByCredentials(userData.username, userData.password);
        
        // The user object returned is the original one, need to reload to see updated values
        const updatedUser = await User.findById(user._id);
        expect(updatedUser.loginAttempts).toBe(0);
      });
    });

    describe('checkDuplicates', () => {
      test('should throw error if username already exists', async () => {
        await expect(
          User.checkDuplicates(userData.username, 'newemail@example.com')
        ).rejects.toThrow('Username already exists');
      });

      test('should throw error if email already exists', async () => {
        await expect(
          User.checkDuplicates('newusername', userData.email)
        ).rejects.toThrow('Email already exists');
      });

      test('should not throw error for unique username and email', async () => {
        await expect(
          User.checkDuplicates('uniqueuser', 'unique@example.com')
        ).resolves.not.toThrow();
      });

      test('should handle email case-insensitivity', async () => {
        await expect(
          User.checkDuplicates('newuser', userData.email.toUpperCase())
        ).rejects.toThrow('Email already exists');
      });
    });
  });

  describe('Instance Methods', () => {
    let user;
    const userData = {
      username: 'instancetest',
      email: 'instance@example.com',
      password: 'InstancePassword123!',
      firstName: 'Instance',
      lastName: 'Test'
    };

    beforeEach(async () => {
      user = new User(userData);
      await user.save();
    });

    describe('toJSON', () => {
      test('should not include password in JSON output', () => {
        const userJSON = user.toJSON();
        
        expect(userJSON).not.toHaveProperty('password');
        expect(userJSON).toHaveProperty('username');
        expect(userJSON).toHaveProperty('email');
        expect(userJSON).toHaveProperty('firstName');
        expect(userJSON).toHaveProperty('lastName');
      });

      test('should not include sensitive fields in JSON output', () => {
        const userJSON = user.toJSON();
        
        expect(userJSON).not.toHaveProperty('password');
        expect(userJSON).not.toHaveProperty('loginAttempts');
        expect(userJSON).not.toHaveProperty('lockUntil');
        // Note: __v is still included in JSON output since it's not explicitly removed
      });
    });

    describe('comparePassword', () => {
      const testPassword = 'TestPassword123!';
      
      beforeEach(async () => {
        user.password = testPassword;
        await user.save();
      });

      test('should return true for correct password', async () => {
        const result = await user.comparePassword(testPassword);
        expect(result).toBe(true);
      });

      test('should return false for incorrect password', async () => {
        const result = await user.comparePassword('wrongpassword');
        expect(result).toBe(false);
      });

      test('should update lastLogin on successful password match', async () => {
        const originalLastLogin = user.lastLogin;
        
        // Wait a moment to ensure timestamp difference
        await new Promise(resolve => setTimeout(resolve, 10));
        
        await user.comparePassword(testPassword);
        
        // Reload user to get updated data
        const reloadedUser = await User.findById(user._id);
        expect(reloadedUser.lastLogin).not.toEqual(originalLastLogin);
        expect(reloadedUser.lastLogin).toBeInstanceOf(Date);
      });
    });

    describe('incLoginAttempts', () => {
      test('should increment login attempts', async () => {
        const originalAttempts = user.loginAttempts;
        
        await user.incLoginAttempts();
        
        // Reload user to get updated data
        const reloadedUser = await User.findById(user._id);
        expect(reloadedUser.loginAttempts).toBe(originalAttempts + 1);
      });

      test('should lock account after max attempts', async () => {
        // Set attempts to just below the limit
        user.loginAttempts = 4;
        await user.save();
        
        await user.incLoginAttempts();
        
        // Reload user to get updated data
        const reloadedUser = await User.findById(user._id);
        expect(reloadedUser.loginAttempts).toBe(5);
        expect(reloadedUser.lockUntil).toBeDefined();
        expect(reloadedUser.lockUntil.getTime()).toBeGreaterThan(Date.now());
      });
    });
  });

  describe('Virtual Properties', () => {
    test('should calculate fullName correctly', () => {
      const userData = {
        username: 'virtualtest',
        email: 'virtual@example.com',
        password: 'VirtualPassword123!',
        firstName: 'John',
        lastName: 'Doe'
      };

      const user = new User(userData);
      expect(user.fullName).toBe('John Doe');
    });

    test('should check if account is locked', async () => {
      const user = new User({
        username: 'locktest',
        email: 'lock@example.com',
        password: 'LockPassword123!',
        firstName: 'Lock',
        lastName: 'Test'
      });

      // Initially not locked
      expect(user.isLocked).toBe(false);

      // Set lock in the future
      user.lockUntil = new Date(Date.now() + 1000000);
      expect(user.isLocked).toBe(true);

      // Set lock in the past
      user.lockUntil = new Date(Date.now() - 1000000);
      expect(user.isLocked).toBe(false);
    });
  });
});