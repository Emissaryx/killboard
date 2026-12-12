import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './style.scss';
import { ApolloClient, ApolloLink, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { BrowserRouter } from 'react-router';
import App from './App';
import { createCache } from './apolloCache';
import { startSessionRenewal } from './auth/auth';
import { createAuthLink } from './auth/authLink';
import { graphqlFetch } from './graphqlFetch';

startSessionRenewal();

const client = new ApolloClient({
  cache: createCache(),
  link: ApolloLink.from([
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
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </ApolloProvider>
  </React.StrictMode>,
);
