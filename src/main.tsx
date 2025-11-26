import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast';
import { GlobalProvider } from './context/GlobalContext.tsx';
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import "./assets/fonts/font.css";
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import './i18n'

const queryClient = new QueryClient();

const client = new ApolloClient({
  uri: "http://localhost:3000/",
  cache: new InMemoryCache(),
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token") ?? ""}`,
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <GlobalProvider>
        <QueryClientProvider client={queryClient}>

          <ApolloProvider client={client}>
            <App />
          </ApolloProvider>

          {/* DEV Mode */}
          {/* <ReactQueryDevtools initialIsOpen={false} /> */}

          <Toaster />

        </QueryClientProvider>
      </GlobalProvider>
    </BrowserRouter>
  </StrictMode>,
)
