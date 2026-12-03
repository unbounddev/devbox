import { StrictMode } from 'react';
import { Container, createRoot } from 'react-dom/client';
import App from './App.tsx';

// Finds <div id="root"></div> in your index.html
const rootElement = document.getElementById('root');
const root = createRoot(rootElement as Container);

// Renders your App inside that root container
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
