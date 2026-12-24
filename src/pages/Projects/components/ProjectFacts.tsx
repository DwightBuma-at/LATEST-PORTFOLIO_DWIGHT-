import type { ReactNode } from 'react';
import { GitHubLogoIcon } from '@radix-ui/react-icons';
import { ArrowUpRight, Eye } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { EASE_OUT } from '@/pages/Projects/components/motion';
import type { Project } from '@/types';

const LINK_CLASS =
  'group inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-[14px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-offset-2 focus-visible:outline-none';
const LINK_ARROW_CLASS =
  'h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5';

const LIST_VARIANTS: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const ROW_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <motion.div variants={ROW_VARIANTS} className="flex flex-col gap-1.5 sm:flex-row sm:gap-6">
      <dt className="shrink-0 text-[14.5px] leading-[1.7] text-[#6B6A65] sm:w-20">{label}</dt>
      <dd className="min-w-0 text-[15px] leading-[1.7] font-medium text-[#141413]">{children}</dd>
    </motion.div>
  );
}

/** Role, focus, stack, and links. A row without data is left out. */
export function ProjectFacts({ project, isWarmBeige }: { project: Project; isWarmBeige: boolean }) {
  const { role, focus, tags, liveUrl, repoUrl } = project;

  return (
    <motion.dl
      variants={LIST_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="space-y-4"
    >
      {role ? <Row label="Role">{role}</Row> : null}
      {focus ? <Row label="Focus">{focus.join(' · ')}</Row> : null}
      <Row label="Stack">
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className={`rounded-lg border px-2.5 py-0.5 font-mono text-[13px] font-normal text-[#3D3C38] transition-colors hover:border-[#D97757]/60 ${
                isWarmBeige ? 'border-[#DFDBD0] bg-[#F1EDE3]' : 'border-[#E5E5E0] bg-[#F7F7F5]'
              }`}
            >
              {tag}
            </li>
          ))}
        </ul>
      </Row>
      {liveUrl || repoUrl ? (
        <Row label="Links">
          <div className="flex flex-wrap gap-3">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`${LINK_CLASS} text-[#141413] ${
                  isWarmBeige
                    ? 'border-[#DFDBD0] bg-[#FAF8F3] hover:bg-[#F1EDE3]'
                    : 'border-[#E5E5E0] bg-white hover:bg-[#F9F9F7]'
                }`}
              >
                <Eye className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                View live site
                <ArrowUpRight className={LINK_ARROW_CLASS} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ) : null}
            {repoUrl ? (
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`${LINK_CLASS} border-[#24292F] bg-[#24292F] text-white hover:bg-[#32383F]`}
              >
                <GitHubLogoIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                View code
                <ArrowUpRight className={LINK_ARROW_CLASS} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </Row>
      ) : null}
    </motion.dl>
  );
}
