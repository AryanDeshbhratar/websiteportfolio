import { useEffect } from 'react';
import { ArrowUpRight, Check, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaceholder: (label: string, configHint: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onPlaceholder,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleLive = () => {
    if (project.liveUrl.trim()) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
    } else {
      onPlaceholder(project.liveButtonLabel, project.configKeyHint);
    }
  };

  const handleRepo = () => {
    if (project.repoUrl.trim()) {
      window.open(project.repoUrl, '_blank', 'noopener,noreferrer');
    } else {
      onPlaceholder(
        'Project Repository / Documentation',
        project.configKeyHint.replace('liveUrl', 'repoUrl')
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1119] border border-slate-700/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0D1119]/95 backdrop-blur border-b border-slate-800">
          <div className="min-w-0">
            <p className="text-xs text-blue-400 font-medium">
              Project {project.number} · {project.categoryLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-lg font-semibold text-white truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-slate-800">
            <MediaFrame
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full aspect-video"
            />
          </div>

          {project.isConceptPreview && (
            <p className="flex items-start gap-2 text-xs text-slate-400 bg-slate-900/70 border border-slate-800 rounded-lg px-3.5 py-2.5">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                The image above is a concept preview placeholder. Replace it with your published screenshot and add your live URL inside{' '}
                <code className="font-mono text-slate-200">src/data/portfolioData.ts</code>.
              </span>
            </p>
          )}

          <div>
            <h4 className="font-display text-base font-semibold text-white mb-2">
              Overview
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">{project.overview}</p>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-white mb-3">
              Key Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.features && (
            <div>
              <h4 className="font-display text-base font-semibold text-white mb-3">
                Core Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-slate-300"
                  >
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              Tools: <span className="text-slate-200 font-medium">{project.tools.join(' · ')}</span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLive}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
              >
                <span>{project.liveButtonLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleRepo}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <span>GitHub / Docs</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PlaceholderNoticeModalProps {
  notice: { label: string; configHint: string } | null;
  onClose: () => void;
}

export function PlaceholderNoticeModal({
  notice,
  onClose,
}: PlaceholderNoticeModalProps) {
  useEffect(() => {
    if (!notice) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#0D1119] border border-slate-700/80 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 text-blue-400" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3
          id="placeholder-modal-title"
          className="font-display text-lg font-semibold text-white"
        >
          Editable Placeholder: {notice.label}
        </h3>
        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          No external link has been invented here. Add your actual public URL or PDF file path inside{' '}
          <code className="font-mono text-xs text-blue-300 bg-slate-900 px-1.5 py-0.5 rounded">
            src/data/portfolioData.ts
          </code>{' '}
          at <code className="font-mono text-xs text-slate-200">{notice.configHint}</code> and this button will automatically open it.
        </p>

        {notice.label.toLowerCase().includes('power bi') ||
        notice.label.toLowerCase().includes('dashboard') ? (
          <p className="text-xs text-slate-400 mt-3 leading-relaxed border-t border-slate-800 pt-3">
            Note: Power BI &ldquo;Publish to web&rdquo; creates a public link viewable by anyone, so avoid using confidential or personal data.
          </p>
        ) : null}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
