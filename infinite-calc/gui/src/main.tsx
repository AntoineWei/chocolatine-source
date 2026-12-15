import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Entry point: mounts the calculator in #root.

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
