import { articleResolvers } from './article.resolver';

export const resolvers = {
  Query: {
    ...articleResolvers.Query
  },
  Mutation: {
    ...articleResolvers.Mutation
  }
};
