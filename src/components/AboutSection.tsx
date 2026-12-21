import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-[#1F2633]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              About
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-4 text-slate-300 text-base leading-relaxed max-w-2xl">
            <p className="text-white font-medium">{ABOUT_CONTENT.lead}</p>
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
