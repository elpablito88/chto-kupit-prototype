import '@fontsource-variable/inter/index.css';
import './app.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './app.js';
createRoot(document.getElementById('app')).render(React.createElement(App));
