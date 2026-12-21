import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LearningSection } from './components/LearningSection';
import { PlaceholderNoticeModal, ProjectDetailModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE_CONFIG, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [placeholderNotice, setPlaceholderNotice] = useState<{
    label: string;
    configHint: string;
  } | null>(null);

  const handleResumeClick = () => {
    const rawUrl = PROFILE_CONFIG.resumePdfUrl.trim();
    if (rawUrl) {
      const isExternal = /^(https?:)?\/\//i.test(rawUrl);
      const resolvedUrl = isExternal
        ? rawUrl
        : `${import.meta.env.BASE_URL}${rawUrl.replace(/^(\.\/|\/)/, '')}`;
      const link = document.createElement('a');
      link.href = resolvedUrl;
      link.download = 'Aryan-Data-Analyst-Resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setPlaceholderNotice({
        label: 'Resume PDF Download',
        configHint: 'PROFILE_CONFIG.resumePdfUrl',
      });
    }
  };

  const handlePlaceholder = (label: string, configHint: string) => {
    setPlaceholderNotice({ label, configHint });
  };

  return (
    <div className="min-h-screen bg-[#0A0D12] text-[#F1F5F9] flex flex-col">
      <Navbar onResumeClick={handleResumeClick} />

      <main className="flex-1">
        <HeroSection
          onResumeClick={handleResumeClick}
          onSocialPlaceholder={(platform, hint) =>
            handlePlaceholder(`${platform} Profile`, hint)
          }
        />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
          onLivePlaceholder={(project) =>
            handlePlaceholder(project.liveButtonLabel, project.configKeyHint)
          }
        />
        <LearningSection />
        <ContactSection
          onResumeClick={handleResumeClick}
          onPlaceholderClick={handlePlaceholder}
        />
      </main>

      <Footer onPlaceholderClick={handlePlaceholder} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholder={handlePlaceholder}
      />

      <PlaceholderNoticeModal
        notice={placeholderNotice}
        onClose={() => setPlaceholderNotice(null)}
      />
    </div>
  );
}
