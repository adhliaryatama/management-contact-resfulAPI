import { prismaClient } from '../src/application/database.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const removeTestUser = async () => {
  await prismaClient.user.deleteMany({
    where: {
      username: 'adhli',
    },
  });
};

// token = username
export const createTestUser = async () => {
  const user = await prismaClient.user.create({
    data: {
      username: 'adhli',
      password: await bcrypt.hash('rahasia', 10),
      name: 'adhli',
    },
  });
  // generate JWT untuk test
  const token = jwt.sign(
    { username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '1d' } // optional, supaya token valid selama test
  );

  return { user, token };
};

export const getTestUser = () => {
  return prismaClient.user.findUnique({
    where: {
      username: 'adhli',
    },
  });
};

// contacts
export const removeAllTestContacts = async () => {
  await prismaClient.contact.deleteMany({
    where: {
      username: 'adhli',
    },
  });
};

export const createTestContact = async () => {
  await prismaClient.contact.create({
    data: {
      username: 'adhli',
      first_name: 'adhli',
      last_name: 'test',
      email: 'test@gmail.com',
      phone: '082233445566',
    },
  });
};

export const getTestContact = () => {
  return prismaClient.contact.findFirst({
    where: {
      username: 'adhli',
    },
  });
};

export const createManyTestContact = async () => {
  for (let i = 0; i <= 15; i++) {
    await prismaClient.contact.create({
      data: {
        username: `adhli`,
        first_name: `adhli ${i}`,
        last_name: `test ${i}`,
        email: `test${i}@gmail.com`,
        phone: `082233445566${i}`,
      },
    });
  }
};

// address
export const removeAllAddresses = async () => {
  await prismaClient.address.deleteMany({
    where: {
      contact: {
        username: 'adhli',
      },
    },
  });
};

export const createTestAddress = async () => {
  const contact = await getTestContact();
  await prismaClient.address.create({
    data: {
      contact_id: contact.id,
      street: 'jalan test',
      city: 'kota test',
      province: 'provinsi test',
      country: 'indonesia',
      postal_code: '123456',
    },
  });
};

export const getTestAddress = () => {
  return prismaClient.address.findFirst({
    where: {
      contact: {
        username: 'adhli',
      },
    },
  });
};
