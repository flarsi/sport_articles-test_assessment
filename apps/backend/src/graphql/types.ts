import { PrismaClient } from '@prisma/client';

export interface GraphQLContext {
  prisma: PrismaClient;
}

export interface ArticleInput {
  title: string;
  content: string;
  imageUrl?: string | null;
}
