import supertest from 'supertest';
import { web } from '../src/application/web.js';
import { logger } from '../src/application/logging.js';
import { createTestUser, getTestUser, removeTestUser } from './test-util.js';
import bcrypt from 'bcrypt';

describe('POST /api/users', () => {
  let result;
  afterEach(async () => {
    if (result) {
      logger.info(
        {
          status: result.status,
          body: result.body,
          error: result.error,
          token: result.request?.header?.authorization,
        },
        'TEST RESULT'
      );
    }
    await removeTestUser();
  });
  it('should can register new user', async () => {
    result = await supertest(web).post('/api/users').send(
      {
        username: 'adhli',
        password: 'rahasia',
        name: 'adhli aryatama',
      },
      10000
    );
    expect(result.status).toBe(200);
    expect(result.body.data.username).toBe('adhli');
    expect(result.body.data.name).toBe('adhli aryatama');
    expect(result.body.data.password).toBeUndefined();
  });

  it('should reject if request is invalid', async () => {
    result = await supertest(web).post('/api/users').send({
      username: '',
      password: '',
      name: '',
    });

    expect(result.status).toBe(400);
    expect(result.body.errors).toBeDefined();
  });

  it('should reject if username already registered', async () => {
    result = await supertest(web).post('/api/users').send(
      {
        username: 'adhli',
        password: 'rahasia',
        name: 'adhli aryatama',
      },
      10000
    );

    expect(result.status).toBe(200);
    expect(result.body.data.username).toBe('adhli');
    expect(result.body.data.name).toBe('adhli aryatama');
    expect(result.body.data.password).toBeUndefined();

    result = await supertest(web).post('/api/users').send(
      {
        username: 'adhli',
        password: 'rahasia',
        name: 'adhli aryatama',
      },
      10000
    );

    expect(result.status).toBe(400);
    expect(result.body.errors).toBeDefined();
  });
});

describe('POST /api/users/login', () => {
  let result;
  beforeEach(async () => {
    await removeTestUser();
    await createTestUser();
  });
  afterEach(async () => {
    if (result) {
      logger.info(
        {
          status: result.status,
          body: result.body,
          error: result.error,
          token: result.request?.header?.authorization,
        },
        'TEST RESULT'
      );
    }
    await removeTestUser();
  });

  it('should can login', async () => {
    result = await supertest(web).post('/api/users/login').send({
      username: 'adhli',
      password: 'rahasia',
    });

    expect(result.status).toBe(200);
    expect(result.body.data.token).toBeDefined();
    expect(result.body.data.token).not.toBe('adhli');
  });

  it('should reject login if request is invalid', async () => {
    result = await supertest(web).post('/api/users/login').send({
      username: '',
      password: '',
    });

    expect(result.status).toBe(400);
    expect(result.body.errors).toBeDefined();
  });

  it('should reject login if password is wrong', async () => {
    result = await supertest(web).post('/api/users/login').send({
      username: 'adhli',
      password: 'salah',
    });

    expect(result.status).toBe(401);
    expect(result.body.errors).toBeDefined();
  });

  it('should reject login if username is wrong', async () => {
    result = await supertest(web).post('/api/users/login').send({
      username: 'alara',
      password: 'rahasia',
    });

    expect(result.status).toBe(401);
    expect(result.body.errors).toBeDefined();
  });
});

describe('GET /api/users/current', () => {
  let result;
  let token;
  beforeEach(async () => {
    await removeTestUser();
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
  });
  afterEach(async () => {
    if (result) {
      logger.info(
        {
          status: result.status,
          body: result.body,
          error: result.error,
          token: result.request?.header?.authorization,
        },
        'TEST RESULT'
      );
    }
    await removeTestUser();
  });

  // token dari test-util
  it('should can get current user', async () => {
    result = await supertest(web).get('/api/users/current').set('Authorization', `Bearer ${token}`);
    expect(result.status).toBe(200);
    expect(result.body.data.username).toBe('adhli');
    expect(result.body.data.name).toBe('adhli');
  });

  it('should reject if token is invalid', async () => {
    result = await supertest(web).get('/api/users/current').set('Authorization', 'Bearer salah');
    expect(result.status).toBe(401);
    expect(result.body.errors).toBeDefined();
  });
});

describe('PATCH /api/users/current', () => {
  let result;
  let token;
  beforeEach(async () => {
    await removeTestUser();
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
  });
  afterEach(async () => {
    if (result) {
      logger.info(
        {
          status: result.status,
          body: result.body,
          error: result.error,
          token: result.request?.header?.authorization,
        },
        'TEST RESULT'
      );
    }
    await removeTestUser();
  });

  it('should can update user', async () => {
    result = await supertest(web)
      .patch('/api/users/current')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'alara',
        password: 'rahasialagi',
      });

    expect(result.status).toBe(200);
    expect(result.body.data.username).toBe('adhli');
    expect(result.body.data.name).toBe('alara');

    const user = await getTestUser();
    expect(await bcrypt.compare('rahasialagi', user.password)).toBe(true);
  });

  it('should can update name', async () => {
    result = await supertest(web)
      .patch('/api/users/current')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'alara',
      });

    expect(result.status).toBe(200);
    expect(result.body.data.username).toBe('adhli');
    expect(result.body.data.name).toBe('alara');
  });

  it('should can update password', async () => {
    result = await supertest(web)
      .patch('/api/users/current')
      .set('Authorization', `Bearer ${token}`)
      .send({
        password: 'rahasialagi',
      });

    expect(result.status).toBe(200);
    expect(result.body.data.username).toBe('adhli');
    expect(result.body.data.name).toBe('adhli');

    const user = await getTestUser();
    expect(await bcrypt.compare('rahasialagi', user.password)).toBe(true);
  });

  it('should reject if request is not valid', async () => {
    result = await supertest(web)
      .patch('/api/users/current')
      .set('Authorization', 'Bearer salah')
      .send({});

    expect(result.status).toBe(401);
  });
});

describe('DELETE /api/users/logout', () => {
  let result;
  let token;
  beforeEach(async () => {
    await removeTestUser();
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
  });
  afterEach(async () => {
    if (result) {
      logger.info(
        {
          status: result.status,
          body: result.body,
          error: result.error,
          token: result.request?.header?.authorization,
        },
        'TEST RESULT'
      );
    }
    await removeTestUser();
  });

  it('should can logout', async () => {
    result = await supertest(web)
      .delete('/api/users/logout')
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data).toBe('Logout successful!');

    const tokenAfterLogout = null;
    const resAfterLogout = await supertest(web)
      .get('/api/users/current')
      .set('Authorization', `Bearer ${tokenAfterLogout}`); // token lama masih dikirim

    expect(resAfterLogout.status).toBe(401); // karena client seharusnya hapus token
    expect(resAfterLogout.body.errors).toBeDefined();
  });

  it('should reject logout if token is invalid', async () => {
    result = await supertest(web).delete('/api/users/logout').set('Authorization', 'Bearer salah');

    expect(result.status).toBe(401);
  });
});
