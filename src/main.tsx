import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Home from './pages/home/index.tsx'
import WorkDetail from './pages/works/index.tsx'

/* A data router (rather than <BrowserRouter>) is required for <Link viewTransition> to animate */
const router = createBrowserRouter([
  { index: true, element: <Home /> },
  { path: '/profile', element: <Home /> },
  { path: '/works/:id', element: <WorkDetail /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
