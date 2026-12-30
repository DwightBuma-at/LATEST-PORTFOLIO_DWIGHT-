import { Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useOutletContext } from 'react-router';
import { ClaudeResponseShell } from '@/components/common/ClaudeResponseShell';
import { KeepExploring } from '@/components/common/KeepExploring';
import { experiences } from '@/data/experience';
import { portfolio } from '@/data/portfolio';
import type { MainLayoutOutletContext } from '@/layouts/MainLayout';
import { ResumeViewer } from '@/pages/Experience/components/ResumeViewer';

const GITHUB_URL = portfolio.socialLinks.find((link) => link.platform === 'github')?.href;
/** Served from public/ so the build never adds a hash to the file name. */
const RESUME_FILE_NAME = 'BUMA-AT_RESUME.pdf';
const RESUME_URL = `/${RESUME_FILE_NAME}`;

const FOLLOW_UP_LINKS = [
  { label: 'What has Dwight built?', to: '/projects' },
  { label: 'What technologies does Dwight use?', to: '/tech-stack' },
  { label: 'How can I hire Dwight?', to: '/contact' },
] as const;

const FOCUS_RING = 'focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:outline-none';
const SECTION_HEADING = 'text-[11px] font-semibold tracking-[0.08em] text-[#6B6A65] uppercase';

export default function Experience() {
  const { isWarmBeige } = useOutletContext<MainLayoutOutletContext>();

  return (
    <ClaudeResponseShell
      prompt="Where has Dwight worked?"
      isWarmBeige={isWarmBeige}
      ariaLabelledBy="experience-heading"
    >
      <div className="space-y-8 font-[family-name:var(--font-geist)]">
        {/* Header */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1
              id="experience-heading"
              className="font-serif text-[28px] leading-[1.18] font-normal tracking-[-0.015em] text-[#141413] sm:text-[34px]"
            >
              Experience
            </h1>
            <p className="text-[15.5px] leading-[1.7] text-[#2E2D2A]">
              Dwight builds and deploys complete web systems, from database to user interface.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <ResumeViewer pdfUrl={RESUME_URL} fileName={RESUME_FILE_NAME} />
            <a
              href={RESUME_URL}
              download={RESUME_FILE_NAME}
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-[14px] font-medium text-[#141413] transition-colors ${FOCUS_RING} ${
                isWarmBeige
                  ? 'border-[#DFDBD0] bg-[#F2EFE8] hover:bg-[#E8E3D8]'
                  : 'border-[#E5E5E0] bg-[#F6F6F4] hover:bg-[#ECECE8]'
              }`}
            >
              <Download className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>

        {/* Work history */}
        <motion.section
          aria-labelledby="work-heading"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <h2 id="work-heading" className={SECTION_HEADING}>
            Work
          </h2>
          <ol
            className={`divide-y rounded-2xl border transition-colors ${
              isWarmBeige
                ? 'divide-[#E6E1D6] border-[#DFDBD0] bg-[#FAF8F3]'
                : 'divide-[#EFEFED] border-[#E5E5E0] bg-white'
            }`}
          >
            {experiences.map((item) => (
              <li key={item.id} className="space-y-3 px-4 py-5 sm:px-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-[16px] font-medium text-[#141413]">{item.role}</h3>
                    <p className="text-[14px] text-[#5C5B57]">
                      {[item.organization, item.type].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <p className="shrink-0 text-[13.5px] text-[#5C5B57] tabular-nums">
                    {item.period}
                  </p>
                </div>
                <ul className="list-disc space-y-1.5 pl-4.5 text-[14.5px] leading-[1.65] text-[#2E2D2A] marker:text-[#8A8882]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <p className="text-[13px] leading-[1.6] text-[#5C5B57]">{item.tech.join(' · ')}</p>
              </li>
            ))}
          </ol>
          <p className="pt-1 text-[14.5px] leading-[1.7] text-[#2E2D2A]">
            Dwight has also built side projects from his freelancing and academics.{' '}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-sm font-medium text-[#1D4ED8] underline underline-offset-2 transition-colors hover:text-[#1E40AF] ${FOCUS_RING}`}
            >
              See them on GitHub
            </a>
          </p>
        </motion.section>

        <KeepExploring links={FOLLOW_UP_LINKS} delay={0.14} />
      </div>
    </ClaudeResponseShell>
  );
}
