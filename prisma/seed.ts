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

  // Create sample customers
  const customer1 = await prisma.customer.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: 'ABC Manufacturing Pvt Ltd',
      email: 'rajesh.kumar@abcmfg.com',
      phone: '+91 98765 43210',
      company: 'ABC Manufacturing Pvt Ltd',
      address: '123 Industrial Area, Mumbai, Maharashtra 400001',
    },
  });

  const customer2 = await prisma.customer.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: 'XYZ Engineering Works',
      email: 'contact@xyzeng.com',
      phone: '+91 87654 32109',
      company: 'XYZ Engineering Works',
      address: '456 Tech Park, Bangalore, Karnataka 560001',
    },
  });

  // Create sample products
  const product1 = await prisma.product.upsert({
    where: { id: 1 },
    update: {},
    create: {
      sku: 'HD-2500',
      name: 'Industrial Drill Machine HD-2500',
      description: 'Heavy-duty industrial drill machine with 2500W motor, suitable for metal and concrete drilling',
      price: 25000.00,
      currency: 'INR',
      images: ['drill-hd2500-1.jpg', 'drill-hd2500-2.jpg'],
    },
  });

  const product2 = await prisma.product.upsert({
    where: { id: 2 },
    update: {},
    create: {
      sku: 'WS-300',
      name: 'Welding Equipment Set WS-300',
      description: 'Complete welding equipment set with 300A capacity, includes electrodes and safety gear',
      price: 45000.00,
      currency: 'INR',
      images: ['welding-ws300-1.jpg', 'welding-ws300-2.jpg'],
    },
  });

  const product3 = await prisma.product.upsert({
    where: { id: 3 },
    update: {},
    create: {
      sku: 'CNC-1000',
      name: 'CNC Milling Machine CNC-1000',
      description: 'Precision CNC milling machine with 1000mm travel, 3-axis control',
      price: 150000.00,
      currency: 'INR',
      images: ['cnc-1000-1.jpg', 'cnc-1000-2.jpg'],
    },
  });

  const product4 = await prisma.product.upsert({
    where: { id: 4 },
    update: {},
    create: {
      sku: 'LP-500',
      name: 'Lathe Machine LP-500',
      description: 'Heavy-duty lathe machine with 500mm swing, digital readout',
      price: 85000.00,
      currency: 'INR',
      images: ['lathe-lp500-1.jpg', 'lathe-lp500-2.jpg'],
    },
  });

  console.log('Seed completed. Admin user:', adminEmail, 'password:', adminPassword);
  console.log('Created customers:', customer1.name, customer2.name);
  console.log('Created products:', product1.name, product2.name, product3.name, product4.name);
}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
