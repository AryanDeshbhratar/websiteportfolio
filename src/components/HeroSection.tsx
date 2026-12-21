import { Download, Github, Linkedin } from 'lucide-react';
import { HERO_METRICS, PROFILE_CONFIG } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  onResumeClick: () => void;
  onSocialPlaceholder: (platform: 'LinkedIn' | 'GitHub', configHint: string) => void;
}

export function HeroSection({ onResumeClick, onSocialPlaceholder }: HeroSectionProps) {
  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: 'LinkedIn' | 'GitHub',
    url: string,
    configHint: string
  ) => {
    if (!url.trim()) {
      e.preventDefault();
      onSocialPlaceholder(platform, configHint);
    }
  };

  return (
    <section id="home" className="pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm text-slate-400 mb-3">
              {PROFILE_CONFIG.location}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              {PROFILE_CONFIG.name}
            </h1>

            <p className="text-lg sm:text-xl text-blue-400 font-medium mt-2">
              {PROFILE_CONFIG.roleHeadline} · {PROFILE_CONFIG.specializations}
            </p>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl mt-5">
              {PROFILE_CONFIG.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                View Projects
              </a>

              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-[#11151D] hover:bg-[#181E29] border border-[#1F2633] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="flex items-center gap-5 mt-6 text-sm text-slate-400">
              <a
                href={PROFILE_CONFIG.linkedinUrl || '#contact'}
                target={PROFILE_CONFIG.linkedinUrl ? '_blank' : undefined}
                rel={PROFILE_CONFIG.linkedinUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) =>
                  handleSocialClick(
                    e,
                    'LinkedIn',
                    PROFILE_CONFIG.linkedinUrl,
                    'PROFILE_CONFIG.linkedinUrl'
                  )
                }
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE_CONFIG.githubUrl || '#contact'}
                target={PROFILE_CONFIG.githubUrl ? '_blank' : undefined}
                rel={PROFILE_CONFIG.githubUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) =>
                  handleSocialClick(
                    e,
                    'GitHub',
                    PROFILE_CONFIG.githubUrl,
                    'PROFILE_CONFIG.githubUrl'
                  )
                }
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#1F2633]">
              <MediaFrame
                src={PROFILE_CONFIG.heroImage}
                alt={PROFILE_CONFIG.heroImageAlt}
                fallbackTitle="Data Analytics Workspace"
                className="w-full aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Simple unboxed summary row */}
        <div className="mt-14 pt-8 border-t border-[#1F2633] grid grid-cols-2 sm:grid-cols-4 gap-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-white">
                {metric.value}
              </p>
              <p className="text-xs text-slate-400 mt-1">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
