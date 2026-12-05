import { PrismaClient, Role } from '@prisma/client'
import * as argon2 from 'argon2'

const prisma = new PrismaClient()

async function main() {
  // Create initial admin user
  const adminPassword = await argon2.hash('ChangeMe123!', {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 4,
  })

  const admin = await prisma.user.upsert({
    where: { email: 'admin@aiesecbhopal.org' },
    update: {},
    create: {
      email: 'admin@aiesecbhopal.org',
      passwordHash: adminPassword,
      role: Role.ADMIN,
      name: 'Admin User',
      forcePasswordChange: true,
    },
  })

  console.log('Created admin user:', admin.email)
  console.log('Please change the password on first login')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
