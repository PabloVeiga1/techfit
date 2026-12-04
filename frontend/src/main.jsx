import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LoginPage from "./pages/Login"
import Cadastrar from './pages/Cadastrar';
const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage /> 
  },
  {
    path: '/cadastrar',
    element: <Cadastrar /> 
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
