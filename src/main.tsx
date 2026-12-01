import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './style.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

// Em produção o HTML já vem pronto do build (pré-geração): só hidratamos.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
