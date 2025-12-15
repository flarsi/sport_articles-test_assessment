import { GetServerSideProps } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ARTICLE_QUERY } from '../../graphql/queries';
import { initializeApollo } from '../../lib/apolloClient';
import { PageLayout } from '../../components/PageLayout';

interface ArticlePageProps {
  article: {
    id: string;
    title: string;
    content: string;
    imageUrl?: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export default function ArticleDetails({ article }: ArticlePageProps) {
  return (
    <PageLayout
      title={article.title}
      actions={
        <Link className="primary" href={`/articles/${article.id}/edit`}>
          Edit Article
        </Link>
      }
    >
      <div className="card">
        <p className="meta">Published {new Date(article.createdAt).toLocaleString()}</p>
        {article.imageUrl && (
          <div className="detail-image">
            <Image src={article.imageUrl} alt={article.title} width={800} height={400} />
          </div>
        )}
        <p>{article.content}</p>
        <Link className="link" href="/">
          ← Back to list
        </Link>
      </div>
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
