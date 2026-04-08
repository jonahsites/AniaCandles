import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;

// Use a global variable to store the root to prevent double initialization
const globalAny: any = window;
if (!globalAny.__root) {
  globalAny.__root = createRoot(rootElement);
}

globalAny.__root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
