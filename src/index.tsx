import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './style.scss';
import { ApolloClient, ApolloLink, HttpLink } from '@apollo/client';
import { ErrorLink } from '@apollo/client/link/error';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { ApolloProvider } from '@apollo/client/react';
import { BrowserRouter } from 'react-router';
import { appBasePath } from './appBasePath';
import App from './App';
import { createCache } from './apolloCache';
import { setSignedIn, trackApiError } from './analytics';
import {
  getSession,
  startSessionRenewal,
  subscribeToSession,
} from './auth/auth';
import { createAuthLink } from './auth/authLink';
import { graphqlFetch } from './graphqlFetch';

startSessionRenewal();

setSignedIn(getSession() != null);
subscribeToSession(() => setSignedIn(getSession() != null));

// Reports failed API requests to Google Analytics as exceptions.
const errorReportingLink = new ErrorLink(({ error, operation }) => {
  const operationName = operation.operationName ?? '(anonymous)';
  if (CombinedGraphQLErrors.is(error)) {
    for (const graphQLError of error.errors) {
      trackApiError({
        operationName,
        kind: 'graphql',
        message: graphQLError.message,
      });
    }
  } else {
    trackApiError({ operationName, kind: 'network', message: error.message });
  }
});

const client = new ApolloClient({
  cache: createCache(),
  link: ApolloLink.from([
    errorReportingLink,
    createAuthLink(),
    new HttpLink({
      uri: 'https://production-api.waremu.com/graphql',
      fetch: graphqlFetch,
    }),
  ]),
});

const container = document.getElementById('root');
if (container == null) {
  throw new Error('Root element not found');
}
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <BrowserRouter
        basename={appBasePath(window.location.pathname) || undefined}
      >
        <App />
      </BrowserRouter>
    </ApolloProvider>
  </React.StrictMode>,
);
