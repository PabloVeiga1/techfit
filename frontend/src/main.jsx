import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import './index.css';
import LoginPage from "./pages/Login"
import Cadastrar from './pages/Cadastrar';
import SplashScreen from './pages/SplashScreen';
import DashBoard from './pages/Dashboard';
import Relogio from './pages/Relogio';
import Exercicios from './pages/Exercicios';

const router = createBrowserRouter([
  {
    path: '/',
    element: <SplashScreen />
  },
  {
    path: '/login',
    element: <LoginPage /> 
  },
  {
    path: '/cadastrar',
    element: <Cadastrar /> 
  },
  {
    path: '/dashboard',
    element: <DashBoard />
  },
  {
    path: '/relogio',
    element: <Relogio />
  },
  {
    path: '/exercicios',
    element: <Exercicios />
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.error('Falha ao registrar Service Worker:', error);
    });
  });
}
