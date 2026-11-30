import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })))
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })))
const Projects = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })))
const ProjectDetail = lazy(() =>
  import('@/pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })),
)
const Experience = lazy(() => import('@/pages/Experience').then((m) => ({ default: m.Experience })))
const Blog = lazy(() => import('@/pages/Blog').then((m) => ({ default: m.Blog })))
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })))
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))

function PageFallback() {
  return <div className="min-h-[40vh]" aria-hidden="true" />
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: '/sobre',
        element: (
          <Suspense fallback={<PageFallback />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: '/projetos',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Projects />
          </Suspense>
        ),
      },
      {
        path: '/projetos/:slug',
        element: (
          <Suspense fallback={<PageFallback />}>
            <ProjectDetail />
          </Suspense>
        ),
      },
      {
        path: '/experiencia',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Experience />
          </Suspense>
        ),
      },
      {
        path: '/blog',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Blog />
          </Suspense>
        ),
      },
      {
        path: '/contato',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: '/404',
        element: (
          <Suspense fallback={<PageFallback />}>
            <NotFound />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<PageFallback />}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
])

export function AppRoutes() {
  return <RouterProvider router={router} />
}
