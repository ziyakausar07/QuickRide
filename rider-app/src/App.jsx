import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import Home from './pages/Home';
import RideHistory from './pages/RideHistory';
import RideTracking from './pages/RideTracking';
import './App.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  {
    path: '/book',
    element: (
      <ProtectedRoute>
        <>
          <Navbar />
          <Home />
        </>
      </ProtectedRoute>
    ),
  },
  {
    path: '/history',
    element: (
      <ProtectedRoute>
        <>
          <Navbar />
          <RideHistory />
        </>
      </ProtectedRoute>
    ),
  },
  {
    path: '/ride/:id',
    element: (
      <ProtectedRoute>
        <>
          <Navbar />
          <RideTracking />
        </>
      </ProtectedRoute>
    ),
  },
], {
  future: {
    v7_relativeSplatPath: true,
  },
});

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <RouterProvider router={router} />
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
