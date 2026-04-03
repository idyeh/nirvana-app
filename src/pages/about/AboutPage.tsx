import { motion } from 'framer-motion';
import { useProjectStore } from '@/stores';

export default function AboutPage() {
  const config = useProjectStore((s) => s.config);

  return (
    <motion.div
      style={{ background: 'var(--color-bg)', color: 'var(--color-fg)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto max-w-3xl px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1
            className="text-3xl font-light tracking-wide"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {config?.title ?? '关于本项目'}
          </h1>
          {config?.subtitle && (
            <p
              className="mt-2 text-sm"
              style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
            >
              {config.subtitle}
            </p>
          )}
        </motion.div>

        <div className="mt-16 flex flex-col gap-16">
          {/* Project introduction */}
          <Section title="项目介绍">
            <p>
              本项目致力于以数字化方式记录、保存和展示中国传统民居建筑及其承载的口述记忆。
              通过三维空间展示、时间线叙事、人物关系图谱与多媒体档案的有机结合，
              我们希望让古村落民居中沉淀的生活记忆重新被看见、被理解、被传承。
            </p>
            <p>
              每一座古宅都不仅仅是砖木结构的建筑实体，更是几代人生活轨迹的空间容器。
              婚丧嫁娶、祭祀迎客、日常起居——这些生活事件与建筑空间紧密交织，
              共同构成了不可替代的文化记忆。
            </p>
            {config && (
              <p>
                当前展示的是位于<strong>{config.region}</strong>的<strong>{config.title}</strong>项目。
              </p>
            )}
          </Section>

          {/* Technical notes */}
          <Section title="技术说明">
            <p>
              展示系统采用参数化三维建筑可视化技术，通过配置化的房间布局与材质参数，
              在不需要高精度建模的前提下快速生成建筑空间展示。
              系统支持多项目复用，不同古宅通过数据配置替换即可生成独立的展示页面。
            </p>
            <p>
              数据层面，系统预留了口述转写文本、人物抽取结果、事件时间线、
              房间-事件映射等结构化数据接口，以便未来接入 AI 辅助整理后的内容数据。
            </p>
          </Section>

          {/* Credits */}
          <Section title="致谢">
            <p>
              感谢所有为本项目提供口述材料的村民与家族后人，
              感谢参与田野调查的研究人员与志愿者，
              感谢为古建筑保护事业持续努力的每一个人。
            </p>
            <p>
              本展示系统的开发受到了数字人文、建筑遗产保护与口述历史等多个领域的启发。
              我们相信，技术可以成为连接过去与未来的桥梁。
            </p>
          </Section>
        </div>

        {/* Footer decoration */}
        <div
          className="mt-20 border-t pt-8 text-center text-xs"
          style={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-muted)',
            fontFamily: 'var(--font-body)',
          }}
        >
          涅槃 Nirvana — 古村落民居口述记忆采集展示系统
        </div>
      </div>
    </motion.div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6 }}
    >
      <h2
        className="mb-6 text-xl font-medium tracking-wide"
        style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
      >
        {title}
      </h2>
      <div
        className="flex flex-col gap-4 text-sm leading-[1.9]"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-fg)',
          opacity: 0.85,
        }}
      >
        {children}
      </div>
    </motion.section>
  );
}
