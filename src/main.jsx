import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Self-hosted fonts: no request to Google's servers, so text shows sooner.
// Variable fonts include every weight in a single file, and their CSS uses
// unicode-range, so the browser downloads only the Latin file this page needs.
import '@fontsource-variable/montserrat';
import '@fontsource-variable/open-sans';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
