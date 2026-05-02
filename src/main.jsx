import React from 'react';
import ReactDOM from 'react-dom/client';
import MainPortal from './MainPortal';
import '../style.css'; // Keep the global styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MainPortal />
  </React.StrictMode>
);
