import 'dotenv/config';
import prisma from './prisma/client';
import { createServer } from './app';

const PORT = Number(process.env.PORT) || 4000;

async function startServer() {
  const { httpServer } = await createServer();

  httpServer.listen(PORT, () => {
    console.log(`🚀 GraphQL server ready at http://localhost:${PORT}/graphql`);
  });
}

startServer().catch(async (error) => {
  console.error('Failed to start backend server:', error);
  await prisma.$disconnect();
  process.exit(1);
});

const signals: NodeJS.Signals[] = ['SIGINT', 'SIGTERM'];
signals.forEach((signal) => {
  process.on(signal, async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
});
