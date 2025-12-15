import { ApolloClient, HttpLink, InMemoryCache, NormalizedCacheObject } from '@apollo/client';
import fetch from 'cross-fetch';

let apolloClient: ApolloClient<NormalizedCacheObject> | undefined;

const createApolloClient = () => {
  const uri =
    process.env.NEXT_PUBLIC_GRAPHQL_API_URL ||
    process.env.GRAPHQL_API_URL ||
    'http://localhost:4000/graphql';

  return new ApolloClient({
    ssrMode: typeof window === 'undefined',
    link: new HttpLink({ uri, fetch }),
    cache: new InMemoryCache()
  });
};

export function initializeApollo(initialState: NormalizedCacheObject | null = null) {
  const _apolloClient = apolloClient ?? createApolloClient();

  if (initialState) {
    _apolloClient.cache.restore(initialState);
  }

  if (typeof window === 'undefined') {
    return _apolloClient;
  }

  if (!apolloClient) {
    apolloClient = _apolloClient;
  }

  return _apolloClient;
}
