import supertest from "supertest";
import {
  createTestAddress,
  createTestContact,
  createTestUser,
  getTestAddress,
  getTestContact,
  removeAllAddresses,
  removeAllTestContacts,
  removeTestUser,
} from "./test-util.js";
import { web } from "../src/application/web.js";
import { logger } from "../src/application/logging.js";

describe("POST /api/contacts/:contactId/addresses", () => {
  let result;
  beforeEach(async () => {
    await createTestUser();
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
        "TEST RESULT",
      );
    }
    await removeAllAddresses();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can create addresses", async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .post("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "Bearer test-token-adhli")
      .send({
        street: "jalan test",
        city: "kota test",
        province: "provinsi test",
        country: "indonesia",
        postal_code: "123456",
      });

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBeDefined();
    expect(result.body.data.street).toBe("jalan test");
    expect(result.body.data.city).toBe("kota test");
    expect(result.body.data.province).toBe("provinsi test");
    expect(result.body.data.country).toBe("indonesia");
    expect(result.body.data.postal_code).toBe("123456");
  });

  it("should reject if addresses request is invalid", async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .post("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "Bearer test-token-adhli")
      .send({});

    expect(result.status).toBe(400);
  });

  it("should reject if addresses contact is not found", async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .post("/api/contacts/" + (testContact.id + 1) + "/addresses")
      .set("Authorization", "Bearer test-token-adhli")
      .send({
        street: "jalan test",
        city: "kota test",
        province: "provinsi test",
        country: "indonesia",
        postal_code: "123456",
      });

    expect(result.status).toBe(404);
  });
});

describe("GET /api/contacts/:contactId/addresses/:addressId", () => {
  let result;
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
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
        "TEST RESULT",
      );
    }
    await removeAllAddresses();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can get addresss", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .get("/api/contacts/" + testContact.id + "/addresses/" + testAddress.id)
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBeDefined();
    expect(result.body.data.street).toBe("jalan test");
    expect(result.body.data.city).toBe("kota test");
    expect(result.body.data.province).toBe("provinsi test");
    expect(result.body.data.country).toBe("indonesia");
    expect(result.body.data.postal_code).toBe("123456");
  });

  it("should reject if contact is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .get(
        "/api/contacts/" +
          (testContact.id + 1) +
          "/addresses/" +
          testAddress.id,
      )
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(404);
  });

  it("should reject if address is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .get(
        "/api/contacts/" +
          testContact.id +
          "/addresses/" +
          (testAddress.id + 1),
      )
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(404);
  });
});

describe("PUT /api/contacts/:contactId/addresses/:addressId", () => {
  let result;
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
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
        "TEST RESULT",
      );
    }
    await removeAllAddresses();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can update address", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .put("/api/contacts/" + testContact.id + "/addresses/" + testAddress.id)
      .set("Authorization", "Bearer test-token-adhli")
      .send({
        street: "jalan test2",
        city: "kota test2",
        province: "provinsi test2",
        country: "indonesia2",
        postal_code: "1234562",
      });

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBe(testAddress.id);
    expect(result.body.data.street).toBe("jalan test2");
    expect(result.body.data.city).toBe("kota test2");
    expect(result.body.data.province).toBe("provinsi test2");
    expect(result.body.data.country).toBe("indonesia2");
    expect(result.body.data.postal_code).toBe("1234562");
  });

  it("should reject if request address is invalid", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .put("/api/contacts/" + testContact.id + "/addresses/" + testAddress.id)
      .set("Authorization", "Bearer test-token-adhli")
      .send({});

    expect(result.status).toBe(400);
  });

  it("should reject if address is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .put(
        "/api/contacts/" +
          testContact.id +
          "/addresses/" +
          (testAddress.id + 1),
      )
      .set("Authorization", "Bearer test-token-adhli")
      .send({
        street: "jalan test2",
        city: "kota test2",
        province: "provinsi test2",
        country: "indonesia2",
        postal_code: "1234562",
      });

    expect(result.status).toBe(404);
  });
});

describe("DELETE /api/contacts/:contactId/addresses/:addressId", () => {
  let result;
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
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
        "TEST RESULT",
      );
    }
    await removeAllAddresses();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can delete address", async () => {
    const testContact = await getTestContact();
    let testAddress = await getTestAddress();

    result = await supertest(web)
      .delete(
        "/api/contacts/" + testContact.id + "/addresses/" + testAddress.id,
      )
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(200);
    expect(result.body.data).toBe("OK");

    testAddress = await getTestAddress();
    expect(testAddress).toBeNull();
  });

  it("should reject if addreess contact is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .delete(
        "/api/contacts/" +
          (testContact.id + 1) +
          "/addresses/" +
          testAddress.id,
      )
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(404);
  });

  it("should reject if addreess is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    result = await supertest(web)
      .delete(
        "/api/contacts/" +
          testContact.id +
          "/addresses/" +
          (testAddress.id + 1),
      )
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(404);
  });
});

describe("GET /api/contacts/:contactId/addresses", () => {
  let result;
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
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
        "TEST RESULT",
      );
    }
    await removeAllAddresses();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can list address", async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .get("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(1);
  });

  it("should reject get address if contact is not found", async () => {
    const testContact = await getTestContact();

    result = await supertest(web)
      .get("/api/contacts/" + (testContact.id + 1) + "/addresses")
      .set("Authorization", "Bearer test-token-adhli");

    expect(result.status).toBe(404);
  });
});
