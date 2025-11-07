import request from 'supertest';
import express from 'express';
import applicationRoutes from '../src/routes/applicationRoutes';
import { errorHandler } from '../src/middleware/errorHandler';
import { connectToDatabase } from '../src/config/database';

// Create a test app
const app = express();
app.use(express.json());
app.use('/api', applicationRoutes);
app.use(errorHandler);

// Connect to DB before tests
beforeAll(async () => {
  await connectToDatabase();
});

describe('Auth Endpoints', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('user');
    expect(res.body.user.email).toBe('test@example.com');
  });

  it('should login a user', async () => {
    // First register
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'login@example.com',
        password: 'password123',
        name: 'Login User'
      });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'login@example.com',
        password: 'password123'
      });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('user');
  });

  it('should fail login with wrong password', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'wrong@example.com',
        password: 'password123',
        name: 'Wrong User'
      });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'wrong@example.com',
        password: 'wrongpassword'
      });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid credentials');
  });
});
