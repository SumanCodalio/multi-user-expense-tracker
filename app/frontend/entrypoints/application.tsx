import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@/styles/global.css';

import Root from '../Root';

const renderStartupError = (error: unknown) => {
  const container = document.getElementById('root');
  if (!container) return;
  const message = error instanceof Error ? error.message : String(error);
  container.innerHTML = `<main style="max-width: 42rem; margin: 3rem auto; padding: 1.5rem; border: 1px solid #fecaca; background: #fef2f2; color: #7f1d1d; border-radius: 0.5rem;"><h1 style="font-size: 1.25rem; font-weight: 700;">Failed to start the application</h1><p>A startup error prevented the expense tracker from loading.</p><pre style="white-space: pre-wrap; font-size: 0.875rem;">${message}</pre></main>`;
};

try {
  const container = document.getElementById('root')!;
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <Root />
    </StrictMode>
  );
} catch (error) {
  renderStartupError(error);
}
