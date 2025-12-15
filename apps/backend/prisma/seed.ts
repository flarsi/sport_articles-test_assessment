import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const seedData = [
  {
    title: 'Historic Championship Win',
    content:
      'In a nail-biting final, the underdogs secured a historic championship win with a buzzer beater.',
    imageUrl:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Rookie Sets New Record',
    content:
      'A rookie point guard broke the franchise assist record in his first season, dazzling crowds all year.',
    imageUrl:
      'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1200&q=80'
  }
];

async function main() {
  await prisma.article.deleteMany();
  await prisma.article.createMany({ data: seedData });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
