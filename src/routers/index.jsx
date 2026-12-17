import { createBrowserRouter, redirect } from 'react-router'

import ProtectedLayout from '../layouts/ProtectedLayout'
import PublicLayout from '../layouts/PublicLayout'
import http from '../utils/http'

const router = createBrowserRouter([
  {
    id: 'root-user',
    path: '/',
    loader: async () => {
      const token = localStorage.getItem('paw2-auth')

      if (!token) {
        throw redirect('/')
      }

      const currentUser = localStorage.getItem('paw2-user')

      return {
        token,
        currentUser: currentUser ? JSON.parse(currentUser) : null,
      }
    },
    Component: ProtectedLayout,
    children: [
      {
        path: '/home',
        loader: async () => {
          const response = await http.get('/fakultas')

          return response.data.data
        },
        lazy: async () => {
          const module = await import('../pages/home/Home')

          return {
            Component: module.default,
          }
        },
      },
    ],
  },
  {
    path: '/',
    Component: PublicLayout,
    children: [
      {
        index: true,
        lazy: async () => {
          const module = await import('../pages/login/Login')

          return {
            Component: module.default,
          }
        },
      },
      {
        path: '/about',
        lazy: async () => {
          const module = await import('../pages/about/About')

          return {
            Component: module.default,
          }
        },
      },
      {
        path: '/register',
        lazy: async () => {
          const module = await import('../pages/register/Register')

          return {
            Component: module.default,
          }
        },
      },
    ],
  },
])

export default router
