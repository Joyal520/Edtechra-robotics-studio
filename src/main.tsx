import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { DesktopStudioApp } from './desktop/DesktopStudioApp';
import './styles.css';

const isDesktopMode =
  typeof window !== 'undefined' &&
  (Boolean(window.edtechraDesktop) || new URLSearchParams(window.location.search).get('desktop') === '1');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isDesktopMode ? <DesktopStudioApp /> : <App />}
  </React.StrictMode>
);
