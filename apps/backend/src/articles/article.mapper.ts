import { Article } from '@prisma/client';

export const mapArticle = (article: Article) => ({
  ...article,
  createdAt: article.createdAt.toISOString(),
  updatedAt: article.updatedAt.toISOString(),
  deletedAt: article.deletedAt ? article.deletedAt.toISOString() : null
});
