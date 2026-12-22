import './App.css'
import { HeroUIProvider } from "@heroui/react";
import Profile from './features/profile/ProfilePage';
import { RouterProvider, createBrowserRouter } from 'react-router';
import MainLayout from './layouts/MainLayout';
import Feed from './pages/Feed';
import AuthLayout from './layouts/AuthLayout';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';
import ProtectedRoute from './routes/ProtectedRoute';
import GuestRoute from './routes/GuestRoute';
import AuthContextProvider from './contexts/authContext';
import PostDetails from './pages/PostDetails';
import { ToastProvider } from '@heroui/react';

const router = createBrowserRouter([
  {
    path: '',
    element: <MainLayout />, children: [
      {
        index: true, element: (
          <ProtectedRoute>
            <Feed />
          </ProtectedRoute>
        )
      },
      {
        path: ":postId", element: (
          <ProtectedRoute>
            <PostDetails />
          </ProtectedRoute>
        )
      },
      {
        path: 'profile', element:
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
      },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: 'auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'Signin', element: <GuestRoute>
          <Signin />
        </GuestRoute>
      },
      {
        path: 'Signup', element: <GuestRoute>
          <Signup />
        </GuestRoute>
      },
    ]
  }

]);

function App() {

  return (
    <>
      <AuthContextProvider>
        <HeroUIProvider>
          <ToastProvider placement="top-center" />
          <RouterProvider router={router}></RouterProvider>
        </HeroUIProvider >
      </AuthContextProvider>
    </>
  );
}

export default App
