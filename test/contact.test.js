import supertest from 'supertest';
import {
  createManyTestContact,
  createTestContact,
  createTestUser,
  getTestContact,
  removeAllTestContacts,
  removeTestUser,
} from './test-util.js';
import { web } from '../src/application/web.js';
import { logger } from '../src/application/logging.js';

describe('POST /api/contacts', () => {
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
    await removeAllTestContacts();
    await removeTestUser();
  });

  it('should can create contact', async () => {
    result = await supertest(web)
      .post('/api/contacts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: 'test',
        last_name: 'test',
        email: 'test@gmail.com',
        phone: '081122334455',
      });

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBeDefined();
    expect(result.body.data.first_name).toBe('test');
    expect(result.body.data.last_name).toBe('test');
    expect(result.body.data.email).toBe('test@gmail.com');
    expect(result.body.data.phone).toBe('081122334455');
  });

  it('should reject contact if authorization is not valid', async () => {
    result = await supertest(web).post('/api/contacts').set('Authorization', 'Bearer salah').send({
      first_name: '',
      last_name: 'test',
      email: 'test',
      phone: '08112233445555555555555555',
    });

    expect(result.status).toBe(401);
    expect(result.body.errors).toBeDefined();
  });

  it('should reject contact if request is not valid', async () => {
    result = await supertest(web)
      .post('/api/contacts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: '',
        last_name: 'test',
        email: 'test',
        phone: '08112233445555555555555555',
      });

    expect(result.status).toBe(400);
    expect(result.body.errors).toBeDefined();
  });
});

describe('GET /api/contacts/:contactId', () => {
  let result;
  let token;
  beforeEach(async () => {
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
    await createTestContact();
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
    await removeAllTestContacts();
    await removeTestUser();
  });

  it('should can get contact', async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .get('/api/contacts/' + testContact.id)
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBe(testContact.id);
    expect(result.body.data.first_name).toBe(testContact.first_name);
    expect(result.body.data.last_name).toBe(testContact.last_name);
    expect(result.body.data.email).toBe(testContact.email);
    expect(result.body.data.phone).toBe(testContact.phone);
  });
  it('should return 404 if contact id is not found', async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .get('/api/contacts/' + (testContact.id + 1))
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(404);
  });
});

describe('PUT /api/contacts/:contactId', () => {
  let result;
  let token;
  beforeEach(async () => {
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
    await createTestContact();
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
    await removeAllTestContacts();
    await removeTestUser();
  });

  it('should can update contact', async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .put('/api/contacts/' + testContact.id)
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: 'alara',
        last_name: 'nazeera',
        email: 'alaranazeera@gmail.com',
        phone: '082233445566',
      });

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBe(testContact.id);
    expect(result.body.data.first_name).toBe('alara');
    expect(result.body.data.last_name).toBe('nazeera');
    expect(result.body.data.email).toBe('alaranazeera@gmail.com');
    expect(result.body.data.phone).toBe('082233445566');
  });

  it('should reject update if request is invalid', async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .put('/api/contacts/' + testContact.id)
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: '',
        last_name: '',
        email: 'alar',
        phone: '',
      });

    expect(result.status).toBe(400);
  });

  it('should reject update if contact is not found', async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .put('/api/contacts/' + (testContact.id + 1))
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: 'alara',
        last_name: 'nazeera',
        email: 'alaranazeera@gmail.com',
        phone: '082233445566',
      });

    expect(result.status).toBe(404);
  });
});

describe('DELETE /api/contacts/:contactId', () => {
  let result;
  let token;
  beforeEach(async () => {
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
    await createTestContact();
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
    await removeAllTestContacts();
    await removeTestUser();
  });

  it('should can delete contact', async () => {
    let testContact = await getTestContact();

    result = await supertest(web)
      .delete('/api/contacts/' + testContact.id)
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data).toBe('OK');

    testContact = await getTestContact();
    expect(testContact).toBeNull();
  });

  it('should reject delete if contact is not found', async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .delete('/api/contacts/' + (testContact.id + 1))
      .set('Authorization', `Bearer ${token}`);
    expect(result.status).toBe(404);
  });
});

describe('SEARCH /api/contacts', () => {
  let result;
  let token;
  beforeEach(async () => {
    const testUser = await createTestUser();
    token = testUser.token; // ambil JWT
    await createManyTestContact();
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
    await removeAllTestContacts();
    await removeTestUser();
  });

  it('should can search without parameter', async () => {
    result = await supertest(web).get('/api/contacts').set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(10);
    expect(result.body.paging.page).toBe(1);
    expect(result.body.paging.total_page).toBe(2);
    expect(result.body.paging.total_item).toBe(16);
  });

  it('should can search to page 2', async () => {
    result = await supertest(web)
      .get('/api/contacts')
      .query({
        page: 2,
      })
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(6);
    expect(result.body.paging.page).toBe(2);
    expect(result.body.paging.total_page).toBe(2);
    expect(result.body.paging.total_item).toBe(16);
  });

  it('should can search using name', async () => {
    result = await supertest(web)
      .get('/api/contacts')
      .query({
        name: 'test 1',
      })
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(7);
    expect(result.body.paging.page).toBe(1);
    expect(result.body.paging.total_page).toBe(1);
    expect(result.body.paging.total_item).toBe(7);
  });

  it('should can search using email', async () => {
    result = await supertest(web)
      .get('/api/contacts')
      .query({
        email: 'test1@gmail.com',
      })
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(1);
    expect(result.body.paging.page).toBe(1);
    expect(result.body.paging.total_page).toBe(1);
    expect(result.body.paging.total_item).toBe(1);
  });

  it('should can search using email', async () => {
    result = await supertest(web)
      .get('/api/contacts')
      .query({
        phone: '0822334455661',
      })
      .set('Authorization', `Bearer ${token}`);

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(7);
    expect(result.body.paging.page).toBe(1);
    expect(result.body.paging.total_page).toBe(1);
    expect(result.body.paging.total_item).toBe(7);
  });
});
