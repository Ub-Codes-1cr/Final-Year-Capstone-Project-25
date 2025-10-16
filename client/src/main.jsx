import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App'
import './index.css';
import { suppressConsoleWarnings } from './utils/errorHandler';
import './utils/bufferPolyfill'; // Import buffer polyfill

// Suppress specific console warnings
suppressConsoleWarnings();

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
