import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onLivePlaceholder: (project: ProjectItem) => void;
}

export function ProjectsSection({
  onSelectProject,
  onLivePlaceholder,
}: ProjectsSectionProps) {
  const handleLiveClick = (project: ProjectItem) => {
    if (project.liveUrl.trim()) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
    } else {
      onLivePlaceholder(project);
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-[#1F2633]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Projects
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-xl">
            Selected Power BI dashboards and web booking project. Preview images and external links are editable placeholders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS_DATA.map((project, idx) => {
            const isFeaturedWide = idx === 2;
            return (
              <article
                key={project.id}
                className={`simple-card rounded-xl overflow-hidden flex flex-col ${
                  isFeaturedWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`block w-full text-left cursor-pointer group ${
                    isFeaturedWide ? 'md:col-span-6' : ''
                  }`}
                  aria-label={`View ${project.title} details`}
                >
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className={`w-full ${
                      isFeaturedWide
                        ? 'aspect-video md:h-full border-b md:border-b-0 md:border-r border-[#1F2633]'
                        : 'aspect-video border-b border-[#1F2633]'
                    }`}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div
                  className={`p-6 flex flex-col flex-1 justify-between ${
                    isFeaturedWide ? 'md:col-span-6' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs text-slate-400 mb-1.5">
                      {project.tools.join(' · ')}
                    </p>
                    <h3 className="font-display text-lg font-medium text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {project.description}
                    </p>

                    {project.features && (
                      <ul className="mt-4 space-y-1 text-xs text-slate-400 list-disc pl-4 marker:text-slate-600">
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-6 pt-4 border-t border-[#1F2633]">
                    <button
                      type="button"
                      onClick={() => handleLiveClick(project)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                    >
                      <span>{project.liveButtonLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Project Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
