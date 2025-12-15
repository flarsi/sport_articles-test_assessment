import { PrismaClient } from '@prisma/client';
import { ArticleInput } from '../graphql/types';
import { sanitizeArticleInput } from './article.validation';
import { mapArticle } from './article.mapper';

const MAX_LIMIT = 50;

export const listArticles = async (
  prisma: PrismaClient,
  limitArg?: number,
  offsetArg?: number
) => {
  const limit = Math.min(limitArg ?? 10, MAX_LIMIT);
  const offset = offsetArg ?? 0;

  const articles = await prisma.article.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: 'desc' },
    skip: offset,
    take: limit
  });

  return articles.map(mapArticle);
};

export const findArticle = async (prisma: PrismaClient, id: string) => {
  const article = await prisma.article.findFirst({
    where: { id, deletedAt: null }
  });

  return article ? mapArticle(article) : null;
};

export const createArticle = async (prisma: PrismaClient, input: ArticleInput) => {
  const data = sanitizeArticleInput(input);
  const article = await prisma.article.create({ data });
  return mapArticle(article);
};

export const updateArticle = async (prisma: PrismaClient, id: string, input: ArticleInput) => {
  const existing = await prisma.article.findFirst({
    where: { id, deletedAt: null }
  });

  if (!existing) {
    return null;
  }

  const data = sanitizeArticleInput(input);
  const updated = await prisma.article.update({ where: { id }, data });
  return mapArticle(updated);
};

export const softDeleteArticle = async (prisma: PrismaClient, id: string) => {
  const existing = await prisma.article.findFirst({
    where: { id, deletedAt: null }
  });

  if (!existing) {
    return false;
  }

  await prisma.article.update({
    where: { id },
    data: { deletedAt: new Date() }
  });

  return true;
};
