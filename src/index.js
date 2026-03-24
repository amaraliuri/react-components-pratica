import React from 'react';
import ReactDOM from 'react-dom/client';
import Home from './pages/Home';
import Details from './components/Details';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Home />
    <Details />
  </React.StrictMode>
);
