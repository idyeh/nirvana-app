import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProjectShell } from '@/components/shell/ProjectShell';

const LandingPage = lazy(() => import('@/pages/landing/LandingPage'));
const HousePage = lazy(() => import('@/pages/house/HousePage'));
const ScrollPage = lazy(() => import('@/pages/scroll/ScrollPage'));
const TimelinePage = lazy(() => import('@/pages/timeline/TimelinePage'));
const PeoplePage = lazy(() => import('@/pages/people/PeoplePage'));
const EventsPage = lazy(() => import('@/pages/events/EventsPage'));
const MediaPage = lazy(() => import('@/pages/media/MediaPage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));

function SuspenseWrap({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-[50vh] items-center justify-center"
          style={{ color: 'var(--color-muted, #8b7355)' }}
        >
          <span className="text-sm tracking-wide" style={{ fontFamily: '"Noto Sans SC", sans-serif' }}>
            加载中...
          </span>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <SuspenseWrap>
        <LandingPage />
      </SuspenseWrap>
    ),
  },
  {
    path: '/projects/:slug',
    element: <ProjectShell />,
    children: [
      {
        index: true,
        element: <Navigate to="house" replace />,
      },
      {
        path: 'house',
        element: <SuspenseWrap><HousePage /></SuspenseWrap>,
      },
      {
        path: 'scroll',
        element: <SuspenseWrap><ScrollPage /></SuspenseWrap>,
      },
      {
        path: 'timeline',
        element: <SuspenseWrap><TimelinePage /></SuspenseWrap>,
      },
      {
        path: 'people',
        element: <SuspenseWrap><PeoplePage /></SuspenseWrap>,
      },
      {
        path: 'events',
        element: <SuspenseWrap><EventsPage /></SuspenseWrap>,
      },
      {
        path: 'media',
        element: <SuspenseWrap><MediaPage /></SuspenseWrap>,
      },
      {
        path: 'about',
        element: <SuspenseWrap><AboutPage /></SuspenseWrap>,
      },
    ],
  },
]);
