import { readFileSync } from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type CsvRow = {
  title: string;
  content: string;
  createdAt?: string;
  imageUrl?: string;
};

function loadSeedData() {
  const csvPath = path.resolve(__dirname, 'sports-articles.csv');
  const fileContent = readFileSync(csvPath, 'utf-8');

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true
  }) as CsvRow[];

  return records.map((record) => ({
    title: record.title,
    content: record.content,
    imageUrl: record.imageUrl || null,
    createdAt: record.createdAt ? new Date(record.createdAt) : undefined
  }));
}

async function main() {
  const seedData = loadSeedData();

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
