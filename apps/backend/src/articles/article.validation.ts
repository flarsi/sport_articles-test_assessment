import { ApolloError } from '@apollo/server/errors';
import { ArticleInput } from '../graphql/types';

export const sanitizeArticleInput = (input: ArticleInput) => {
  const title = input.title?.trim();
  const content = input.content?.trim();

  if (!title) {
    throw new ApolloError('Title is required.');
  }

  if (!content) {
    throw new ApolloError('Content is required.');
  }

  const imageUrl = input.imageUrl?.trim() || null;

  return {
    title,
    content,
    imageUrl
  };
};
