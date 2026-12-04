import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import LoginPage from "./pages/Login"
import Cadastrar from './pages/Cadastrar';
import SplashScreen from './pages/SplashScreen';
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
    path: '*',
    element: <Navigate to="/" replace />
  },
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
