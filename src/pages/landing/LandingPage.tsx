import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects, getProjectData } from '@/data/mock';
import type { ProjectConfig } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

function ProjectCard({ config, index }: { config: ProjectConfig; index: number }) {
  const data = getProjectData(config.slug);
  const roomCount = data?.house.rooms.length ?? 0;
  const personCount = data?.people.length ?? 0;
  const timelineCount = data?.timeline.length ?? 0;

  return (
    <motion.div
      custom={index + 2}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      <Link
        to={`/projects/${config.slug}`}
        className="group block overflow-hidden rounded-lg transition-shadow hover:shadow-xl"
        style={{
          background: 'var(--color-bg)',
          border: '1px solid var(--color-border)',
        }}
      >
        {/* Cover image placeholder */}
        <div
          className="relative aspect-[16/10] overflow-hidden"
          style={{ background: 'var(--color-secondary)' }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ color: 'var(--color-subtle)', opacity: 0.6 }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          </div>
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `linear-gradient(135deg, ${config.theme.colors.primary}22, ${config.theme.colors.accent}33)`,
            }}
          />
        </div>

        {/* Card content */}
        <div className="p-5">
          <h3
            className="text-xl font-semibold leading-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
          >
            {config.title}
          </h3>
          {config.subtitle && (
            <p
              className="mt-1 text-sm leading-relaxed"
              style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
            >
              {config.subtitle}
            </p>
          )}
          <p
            className="mt-2 text-xs tracking-wide"
            style={{ color: 'var(--color-muted)', opacity: 0.7 }}
          >
            {config.region}
          </p>

          {/* Stats */}
          <div
            className="mt-4 flex gap-4 border-t pt-3 text-xs"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted)' }}
          >
            <span>{roomCount} 空间</span>
            <span>{personCount} 人物</span>
            <span>{timelineCount} 时间节点</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function LandingPage() {
  const scrollToProjects = useCallback(() => {
    document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div style={{ background: 'var(--color-bg)', color: 'var(--color-fg)' }}>
      {/* Hero section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
        {/* Background gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, var(--color-primary) 0%, transparent 40%), linear-gradient(0deg, var(--color-bg) 0%, transparent 30%)`,
            opacity: 0.12,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 40%, var(--color-primary), transparent)`,
            opacity: 0.06,
          }}
        />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <motion.h1
            className="text-7xl font-light tracking-widest sm:text-8xl md:text-9xl"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            涅槃
          </motion.h1>

          <motion.p
            className="mt-4 text-lg tracking-[0.3em] sm:text-xl"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-muted)',
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            古村落民居口述记忆采集展示系统
          </motion.p>

          <motion.p
            className="mt-8 max-w-lg text-sm leading-relaxed"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--color-muted)',
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            以三维空间为线索，将口述历史、家族谱系、生活仪式与影像档案
            编织为沉浸式叙事，让古村落民居中沉淀的记忆重新鲜活。
          </motion.p>

          {/* Scroll indicator */}
          <motion.button
            onClick={scrollToProjects}
            className="mt-16 flex flex-col items-center gap-2 border-none bg-transparent"
            style={{ color: 'var(--color-subtle)', cursor: 'pointer' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            whileHover={{ opacity: 1 }}
          >
            <span className="text-xs tracking-widest" style={{ fontFamily: 'var(--font-body)' }}>
              探索项目
            </span>
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </motion.svg>
          </motion.button>
        </div>
      </section>

      {/* Projects section */}
      <section id="projects-section" className="mx-auto max-w-5xl px-6 py-24">
        <motion.h2
          className="mb-2 text-2xl font-light tracking-wide"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          项目
        </motion.h2>
        <motion.p
          className="mb-12 text-sm"
          style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          选择一座古宅，走进它的空间与故事。
        </motion.p>

        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((config, i) => (
            <ProjectCard key={config.slug} config={config} index={i} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t px-6 py-12 text-center text-xs"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-subtle)',
          fontFamily: 'var(--font-body)',
        }}
      >
        涅槃 Nirvana — 古村落民居口述记忆采集展示系统
      </footer>
    </div>
  );
}
