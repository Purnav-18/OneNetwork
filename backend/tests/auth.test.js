const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const User = require('../models/User');

const testUser = {
  name: 'Test Account',
  email: `test_${Date.now()}@domain.com`,
  mobile: `${Math.floor(1000000000 + Math.random() * 9000000000)}`, // 10 random digits
  password: 'testpassword123',
};

beforeAll(async () => {
  // Ensure database is connected
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/onenetwork');
  }
});

afterAll(async () => {
  // Clean up user
  await User.deleteMany({ email: testUser.email });
  // Close database connection
  await mongoose.connection.close();
});

describe('Authentication API Suite', () => {
  it('should register a new user successfully', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body).toHaveProperty('message');
  });

  it('should reject registration if email is duplicate', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('success', false);
  });

  it('should successfully authenticate registered credentials', async () => {
    // For testing login, we first verify the registered user in DB (simulate OTP verification completion)
    await User.findOneAndUpdate(
      { email: testUser.email },
      { isVerified: true }
    );

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        emailOrMobile: testUser.email,
        password: testUser.password,
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('email', testUser.email);
  });
});
