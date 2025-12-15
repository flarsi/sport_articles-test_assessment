import type { AppProps } from 'next/app';
import { ApolloProvider } from '@apollo/client';
import { useMemo } from 'react';
import type { NormalizedCacheObject } from '@apollo/client';
import { initializeApollo } from '../lib/apolloClient';
import '../styles/globals.css';

type PagePropsWithApollo = { initialApolloState?: NormalizedCacheObject | null };

export default function App({ Component, pageProps }: AppProps<PagePropsWithApollo>) {
  const client = useMemo(() => initializeApollo(pageProps.initialApolloState ?? null), [pageProps.initialApolloState]);

  return (
    <ApolloProvider client={client}>
      <Component {...pageProps} />
    </ApolloProvider>
  );
}
