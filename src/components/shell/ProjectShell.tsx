import { Outlet, NavLink, useParams, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useProjectData } from '@/hooks/useProjectData';
import { useProjectStore } from '@/stores/projectStore';
import { InfoDrawer } from '@/components/common/InfoDrawer';

const PAGE_META: Record<string, { label: string; path: string }> = {
  house: { label: '建筑', path: 'house' },
  scroll: { label: '画卷', path: 'scroll' },
  timeline: { label: '时间线', path: 'timeline' },
  people: { label: '人物', path: 'people' },
  events: { label: '礼俗', path: 'events' },
  media: { label: '影像', path: 'media' },
  about: { label: '关于', path: 'about' },
};

export function ProjectShell() {
  const { slug } = useParams<{ slug: string }>();
  const { loaded } = useProjectData(slug);
  const config = useProjectStore((s) => s.config);
  const location = useLocation();

  useTheme();

  if (!loaded || !config) {
    return <LoadingScreen />;
  }

  const enabledPages = Object.entries(config.enabledPages)
    .filter(([, enabled]) => enabled)
    .map(([key]) => PAGE_META[key])
    .filter(Boolean);

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-fg)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Navigation bar */}
      <nav
        className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-6 px-6"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--color-bg) 85%, transparent)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        {/* Back to home */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-1.5 text-xs tracking-wide transition-opacity duration-200 hover:opacity-70"
          style={{ color: 'var(--color-muted)', textDecoration: 'none' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          首页
        </Link>

        {/* Project title */}
        <span
          className="mr-auto truncate text-sm font-medium tracking-wide"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
        >
          {config.title}
        </span>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {enabledPages.map(({ label, path }) => (
            <NavLink
              key={path}
              to={`/projects/${slug}/${path}`}
              className="relative rounded px-3 py-1.5 text-xs tracking-wide transition-colors duration-200"
              style={({ isActive }) => ({
                color: isActive ? 'var(--color-primary)' : 'var(--color-muted)',
                fontFamily: 'var(--font-body)',
                fontWeight: isActive ? 500 : 400,
                textDecoration: 'none',
              })}
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-3 right-3 h-px"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                      layoutId="nav-underline"
                      transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Page content with transitions */}
      <main className="relative flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Info drawer */}
      <InfoDrawer />
    </div>
  );
}

function LoadingScreen() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      style={{
        backgroundColor: '#f5f2eb',
        color: '#8b7355',
        fontFamily: '"Noto Sans SC", sans-serif',
      }}
    >
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="h-8 w-8 rounded-full"
          style={{ border: '2px solid #d4cfc4', borderTopColor: '#4a5568' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <span className="text-sm tracking-wide">加载项目中...</span>
      </motion.div>
    </div>
  );
}
