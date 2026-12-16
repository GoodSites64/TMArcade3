import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './styles/index.css';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element was not found.');
}

// StrictMode is intentionally omitted: its development-only mount/unmount
// cycle would trigger the player cleanup and leave browser fullscreen.
createRoot(rootElement).render(<App />);
