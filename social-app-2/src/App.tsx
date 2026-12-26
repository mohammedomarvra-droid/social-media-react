import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react';
import Home from './features/Home/Home'
import Layout from './components/layout/Layout'
import Profile from './features/Profile/Profile'
import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import Feed from './features/feed/Feed'
import {AuthContextProvider} from './Context/AuthContext'
import ProtectedRoute from './components/ui/ProtectedRoute'
import MainRouting from './components/ui/MainRouting'
import PostDetails from './features/postdetails/PostDetails'
import MyPosts from './features/feed/componenest/MyPosts'
import ChangePasswordFun from './features/auth/change-password/ChangPassword'


const Notifcation= lazy(() => import('./Notifcation/Notifcation'));


// import CounterContext from './Context/CounterContext'




export default function App() {


  const routes = createBrowserRouter([
    { path: '/', element: <MainRouting> <Home></Home></MainRouting> },
    {
      element: <Layout></Layout>, children: [
        { path: '/profile/:id', element: <ProtectedRoute> <Profile></Profile></ProtectedRoute> },
        { path: '/feed', element: <ProtectedRoute> <Feed></Feed></ProtectedRoute> },
        { path: '/notifcation', element: <ProtectedRoute> <Suspense fallback={<h1>Loading</h1>}><Notifcation></Notifcation></Suspense> </ProtectedRoute> },
        { path: '/postdetails/:id', element: <ProtectedRoute> <PostDetails></PostDetails></ProtectedRoute> },
        { path: '/myposts', element:<ProtectedRoute><MyPosts /></ProtectedRoute>  },
        { path: '/saved', element: <h2>Saved posts</h2> },
        { path: "/forgot-password", element: <p>Coming soon</p> },
        { path: "/change-password", element: <ChangePasswordFun /> },
      ]
    }

  ])

  return (
    <div>
      <AuthContextProvider>
        <ToastContainer autoClose={3000} ></ToastContainer>
        <RouterProvider router={routes}></RouterProvider>
      </AuthContextProvider>
      {/* <CounterContext> <RouterProvider router={routes}></RouterProvider> </CounterContext>    */}
    </div>
  )
}
