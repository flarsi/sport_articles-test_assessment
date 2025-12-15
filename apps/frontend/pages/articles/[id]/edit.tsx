import { GetServerSideProps } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/router';
import { ARTICLE_QUERY, ARTICLES_QUERY } from '../../../graphql/queries';
import { UPDATE_ARTICLE_MUTATION } from '../../../graphql/mutations';
import { ArticleForm } from '../../../components/ArticleForm';
import { PageLayout } from '../../../components/PageLayout';
import { initializeApollo } from '../../../lib/apolloClient';
import { DEFAULT_ARTICLE_LIMIT } from '../../../constants/articles';

interface EditArticleProps {
  article: {
    id: string;
    title: string;
    content: string;
    imageUrl?: string | null;
  };
}

export default function EditArticlePage({ article }: EditArticleProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const [updateArticle, { loading }] = useMutation(UPDATE_ARTICLE_MUTATION, {
    refetchQueries: [
      { query: ARTICLE_QUERY, variables: { id: article.id } },
      { query: ARTICLES_QUERY, variables: { limit: DEFAULT_ARTICLE_LIMIT } }
    ]
  });

  const handleSubmit = async (values: { title: string; content: string; imageUrl?: string | null }) => {
    setServerError(null);
    try {
      await updateArticle({ variables: { id: article.id, input: values } });
      router.push(`/article/${article.id}`);
    } catch (error: any) {
      setServerError(error.message ?? 'Unable to update article');
    }
  };

  return (
    <PageLayout
      title={`Edit: ${article.title}`}
      actions={
        <Link className="link" href={`/article/${article.id}`}>
          ← Back to details
        </Link>
      }
    >
      <ArticleForm
        initialValues={article}
        onSubmit={handleSubmit}
        isSubmitting={loading}
        serverError={serverError}
        submitLabel="Update"
      />
    </PageLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const id = params?.id as string;

  if (!id) {
    return { notFound: true };
  }
  const apolloClient = initializeApollo();

  const { data } = await apolloClient.query({
    query: ARTICLE_QUERY,
    variables: { id }
  });

  if (!data?.article) {
    return { notFound: true };
  }

  return {
    props: {
      initialApolloState: apolloClient.cache.extract(),
      article: data.article
    }
  };
};
