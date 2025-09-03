import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './components/portfolio.css'; // ✅ THIS IS WHERE YOU IMPORT TAILWIND

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
