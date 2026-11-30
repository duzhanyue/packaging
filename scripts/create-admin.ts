import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ========== 在这里改你的账号密码 ==========
  const username = 'admin';
  const password = 'hbxc666*';
  // =========================================

  const hash = await bcrypt.hash(password, 10);

  const admin = await prisma.admin.upsert({
    where: { username },
    update: { passwordHash: hash },
    create: { username, passwordHash: hash },
  });

  console.log('✅ 创建/更新成功：', admin.username);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
