import { PROFILE_CONFIG } from '../data/portfolioData';

interface FooterProps {
  onPlaceholderClick: (label: string, configHint: string) => void;
}

export function Footer({ onPlaceholderClick }: FooterProps) {
  const year = new Date().getFullYear();

  const handleSocial = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string,
    configHint: string
  ) => {
    if (!url.trim()) {
      e.preventDefault();
      onPlaceholderClick(label, configHint);
    }
  };

  return (
    <footer className="border-t border-[#1F2633] py-8">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>
          &copy; {year} {PROFILE_CONFIG.name} · {PROFILE_CONFIG.location}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE_CONFIG.linkedinUrl || '#contact'}
            target={PROFILE_CONFIG.linkedinUrl ? '_blank' : undefined}
            rel={PROFILE_CONFIG.linkedinUrl ? 'noopener noreferrer' : undefined}
            onClick={(e) =>
              handleSocial(
                e,
                'LinkedIn Profile',
                PROFILE_CONFIG.linkedinUrl,
                'PROFILE_CONFIG.linkedinUrl'
              )
            }
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_CONFIG.githubUrl || '#contact'}
            target={PROFILE_CONFIG.githubUrl ? '_blank' : undefined}
            rel={PROFILE_CONFIG.githubUrl ? 'noopener noreferrer' : undefined}
            onClick={(e) =>
              handleSocial(
                e,
                'GitHub Profile',
                PROFILE_CONFIG.githubUrl,
                'PROFILE_CONFIG.githubUrl'
              )
            }
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a href="#home" className="hover:text-white transition-colors">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
