import './index.css'
import App from './App.tsx'
import { AuthProvider } from './app/auth/authProvider.tsx'
import { BrowserRouter } from 'react-router-dom'
import React from 'react'
import ReactDOM from "react-dom/client";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);