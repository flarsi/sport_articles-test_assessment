import http from 'http';
import express from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { expressMiddleware } from '@apollo/server/express4';

import prisma from './prisma/client';
import typeDefs from './graphql/schema';
import { resolvers } from './graphql/resolvers';
import { GraphQLContext } from './graphql/types';

export async function createServer() {
  const app = express();
  app.use(cors());
  app.use(json());

  const httpServer = http.createServer(app);

  const server = new ApolloServer<GraphQLContext>({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })]
  });

  await server.start();

  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async (): Promise<GraphQLContext> => ({ prisma })
    })
  );

  return { app, httpServer };
}
