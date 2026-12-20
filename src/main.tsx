import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import App from './App.tsx';
import { MotionConfig } from 'motion/react';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion='user'>
    <QueryClientProvider client={queryClient}>
      <StrictMode>
        <App />
      </StrictMode>
    </QueryClientProvider>
  </MotionConfig>,
);
