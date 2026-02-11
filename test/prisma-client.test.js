import { prismaClient } from "../src/application/database.js";

it("test prisma client", async () => {
  await prismaClient.$connect();

  console.log("berhasil connect");

  expect(prismaClient).toBeDefined();

  await prismaClient.$disconnect();
});
