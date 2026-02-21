import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

const target = document.getElementById('configurator-react-root');
createRoot(target).render(<React.StrictMode><App/></React.StrictMode>);