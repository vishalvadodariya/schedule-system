import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Check if default user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: 'admin@scheduling.com' },
  });

  if (existingUser) {
    console.log('⚠️  Default user already exists, skipping...');
    return;
  }

  // Create default admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const user = await prisma.user.create({
    data: {
      email: 'admin@scheduling.com',
      password: hashedPassword,
      name: 'Admin User',
    },
  });

  console.log('✅ Default user created:');
  console.log(`   ID: ${user.id}`);
  console.log(`   Email: ${user.email}`);
  console.log(`   Name: ${user.name}`);
  console.log('');
  console.log('   Login credentials:');
  console.log('   Email: admin@scheduling.com');
  console.log('   Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
