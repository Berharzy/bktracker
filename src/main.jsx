import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ColorTheme } from './Style/ColorTheme.js'
import App from './App.jsx'

// Função para transformar o objeto JS em Variáveis CSS Globais
const injectGlobalTheme = (theme) => {
  const root = document.documentElement; // Seleciona a tag <html>
  Object.keys(theme).forEach((key) => {
    // Transforma 'primary' em '--color-primary'
    root.style.setProperty(`--color-${key}`, theme[key]);
  });
};

// Executa a injeção do tema
injectGlobalTheme(ColorTheme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
