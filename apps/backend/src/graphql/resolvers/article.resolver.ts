import { ApolloError } from '@apollo/server/errors';
import { GraphQLContext, ArticleInput } from '../types';
import {
  listArticles,
  findArticle,
  createArticle,
  updateArticle,
  softDeleteArticle
} from '../../articles/article.service';

export const articleResolvers = {
  Query: {
    articles: (_: unknown, args: { limit?: number; offset?: number }, ctx: GraphQLContext) =>
      listArticles(ctx.prisma, args.limit, args.offset),
    article: (_: unknown, args: { id: string }, ctx: GraphQLContext) => findArticle(ctx.prisma, args.id)
  },
  Mutation: {
    createArticle: async (_: unknown, args: { input: ArticleInput }, ctx: GraphQLContext) =>
      createArticle(ctx.prisma, args.input),
    updateArticle: async (
      _: unknown,
      args: { id: string; input: ArticleInput },
      ctx: GraphQLContext
    ) => {
      const updated = await updateArticle(ctx.prisma, args.id, args.input);
      if (!updated) {
        throw new ApolloError('Article not found.');
      }
      return updated;
    },
    deleteArticle: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
      const deleted = await softDeleteArticle(ctx.prisma, args.id);
      if (!deleted) {
        throw new ApolloError('Article not found.');
      }
      return true;
    }
  }
};
