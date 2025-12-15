import { gql } from '@apollo/client';

export const ARTICLES_QUERY = gql`
  query Articles($limit: Int, $offset: Int) {
    articles(limit: $limit, offset: $offset) {
      id
      title
      content
      imageUrl
      createdAt
    }
  }
`;

export const ARTICLE_QUERY = gql`
  query Article($id: ID!) {
    article(id: $id) {
      id
      title
      content
      imageUrl
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
