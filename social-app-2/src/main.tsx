import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import {AuthContextProvider} from './Context/AuthContext.tsx'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
const queryClient = new QueryClient()
createRoot(document.getElementById('root')!).render(

    <AuthContextProvider>
        <QueryClientProvider client={queryClient}>
            < ReactQueryDevtools  initialIsOpen={false}/>
            <App />
        </QueryClientProvider>
    </AuthContextProvider>

)
