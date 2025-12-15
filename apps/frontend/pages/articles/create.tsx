import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { CREATE_ARTICLE_MUTATION } from '../../graphql/mutations';
import { ARTICLES_QUERY } from '../../graphql/queries';
import { ArticleForm } from '../../components/ArticleForm';
import { PageLayout } from '../../components/PageLayout';
import { DEFAULT_ARTICLE_LIMIT } from '../../constants/articles';

export default function CreateArticlePage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const [createArticle, { loading }] = useMutation(CREATE_ARTICLE_MUTATION, {
    refetchQueries: [{ query: ARTICLES_QUERY, variables: { limit: DEFAULT_ARTICLE_LIMIT } }]
  });

  const handleSubmit = async (values: { title: string; content: string; imageUrl?: string | null }) => {
    setServerError(null);
    try {
      await createArticle({ variables: { input: values } });
      router.push('/');
    } catch (error: any) {
      setServerError(error.message ?? 'Unable to create article');
    }
  };

  return (
    <PageLayout
      title="Create Article"
      actions={
        <Link className="link" href="/">
          ← Back to list
        </Link>
      }
    >
      <ArticleForm onSubmit={handleSubmit} isSubmitting={loading} serverError={serverError} submitLabel="Create" />
    </PageLayout>
  );
}
