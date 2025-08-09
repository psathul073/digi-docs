import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 300000, // 5 minutes
      cacheTime: 1800000, // 30 minutes
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      suspense: true
    }
  }
})

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient} >
    <App />
  </QueryClientProvider>

)
