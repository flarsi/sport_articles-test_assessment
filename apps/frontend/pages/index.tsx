import { GetServerSideProps } from 'next';
import Link from 'next/link';
import { Reference, useMutation, useQuery } from '@apollo/client';
import { useState } from 'react';
import { ARTICLES_QUERY } from '../graphql/queries';
import { DELETE_ARTICLE_MUTATION } from '../graphql/mutations';
import { initializeApollo } from '../lib/apolloClient';
import { PageLayout } from '../components/PageLayout';
import { DEFAULT_ARTICLE_LIMIT } from '../constants/articles';

interface Article {
  id: string;
  title: string;
  content: string;
  imageUrl?: string | null;
  createdAt: string;
}

interface HomePageProps {
  initialArticles: Article[];
}

export default function HomePage({ initialArticles = [] }: HomePageProps) {
  const [hasMore, setHasMore] = useState(initialArticles.length === DEFAULT_ARTICLE_LIMIT);
  const { data, loading, error, fetchMore } = useQuery(ARTICLES_QUERY, {
    variables: { limit: DEFAULT_ARTICLE_LIMIT, offset: 0 },
    notifyOnNetworkStatusChange: true
  });

  const [deleteArticle, { loading: deleting }] = useMutation(DELETE_ARTICLE_MUTATION, {
    refetchQueries: [
      { query: ARTICLES_QUERY, variables: { limit: DEFAULT_ARTICLE_LIMIT, offset: 0 } }
    ],
    awaitRefetchQueries: true,
    update(cache, { data }, { variables }) {
      if (!data?.deleteArticle || !variables?.id) {
        return;
      }

      cache.modify({
        fields: {
          articles(existingRefs: ReadonlyArray<Reference> = [], { readField }) {
            return existingRefs.filter(
              (articleRef) => readField('id', articleRef) !== variables.id
            );
          }
        }
      });
    }
  });

  const articles = data?.articles ?? initialArticles;

  const handleDelete = async (id: string) => {
    if (typeof window !== 'undefined') {
      const shouldDelete = window.confirm('Are you sure you want to delete this article?');
      if (!shouldDelete) {
        return;
      }
    }

    await deleteArticle({ variables: { id } });
  };

  const handleLoadMore = async () => {
    const result = await fetchMore({
      variables: {
        offset: articles.length,
        limit: DEFAULT_ARTICLE_LIMIT
      },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) {
          return prev;
        }
        return {
          articles: [...(prev?.articles ?? []), ...fetchMoreResult.articles]
        };
      }
    });

    if (!result.data?.articles || result.data.articles.length < DEFAULT_ARTICLE_LIMIT) {
      setHasMore(false);
    }
  };

  return (
    <PageLayout
      title="Sports Articles"
      actions={
        <Link className="primary" href="/articles/create">
          Create Article
        </Link>
      }
    >
      {loading && <p>Loading articles...</p>}
      {error && <p className="error">Failed to load articles.</p>}

      {articles && articles.length === 0 && !loading && !error && (
        <p>No articles yet. Create the first one!</p>
      )}

      <div className="grid">
        {articles?.map((article: Article) => (
          <article key={article.id} className="card">
            <div className="card-content">
              <div className="card-header">
                <div>
                  <h3>{article.title}</h3>
                  <span className="meta">{new Date(article.createdAt).toLocaleString()}</span>
                </div>
              </div>
              <p>{article.content.slice(0, 140)}...</p>
            </div>
            <div className="card-actions">
              <Link href={`/article/${article.id}`}>View</Link>
              <Link href={`/articles/${article.id}/edit`}>Edit</Link>
              <button onClick={() => handleDelete(article.id)} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </article>
        ))}
      </div>
      {hasMore && (
        <div className="load-more">
          <button className="primary" onClick={handleLoadMore} disabled={loading}>
            {loading ? 'Loading...' : 'Load more'}
          </button>
        </div>
      )}
    </PageLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const apolloClient = initializeApollo();

  const { data } = await apolloClient.query({
    query: ARTICLES_QUERY,
    variables: { limit: DEFAULT_ARTICLE_LIMIT }
  });

  return {
    props: {
      initialApolloState: apolloClient.cache.extract(),
      initialArticles: data?.articles ?? []
    }
  };
};
