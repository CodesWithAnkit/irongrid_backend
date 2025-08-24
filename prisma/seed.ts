import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin', description: 'System administrator' },
  });

  await prisma.role.upsert({
    where: { name: 'manager' },
    update: {},
    create: { name: 'manager', description: 'Business manager' },
  });

  await prisma.role.upsert({
    where: { name: 'sales' },
    update: {},
    create: { name: 'sales', description: 'Sales representative' },
  });

  const adminEmail = 'admin@sanvi.local';
  const adminPassword = 'Admin@12345';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: passwordHash,
      firstName: 'System',
      lastName: 'Admin',
      isActive: true,
    },
  });

  // Ensure admin user has admin role
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: adminRole.id } },
    update: {},
    create: {
      user: { connect: { email: adminEmail } },
      role: { connect: { name: 'admin' } },
    },
  });

  console.log('Seed completed. Admin user:', adminEmail, 'password:', adminPassword);
}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
