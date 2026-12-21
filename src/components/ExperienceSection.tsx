import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-[#1F2633]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-16">
        {/* Experience */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Experience
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-8">
            {EXPERIENCE_DATA.map((exp) => (
              <article key={exp.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-display text-xl font-medium text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-blue-400 mt-0.5">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <p className="font-mono tabular-nums text-xs text-slate-400 shrink-0">
                    {exp.duration}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-4">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-300 list-disc pl-5 marker:text-slate-600">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-slate-400 leading-relaxed mt-5 pt-4 border-t border-[#1F2633]">
                  <span className="text-slate-200 font-medium">Why this helps in analytics: </span>
                  {exp.analyticalBridge}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 pt-16 border-t border-[#1F2633]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Education
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {EDUCATION_DATA.map((edu, index) => (
              <article
                key={edu.id}
                className={index < EDUCATION_DATA.length - 1 ? 'pb-6 border-b border-[#1F2633]' : ''}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-lg font-medium text-white">
                    {edu.degree}
                  </h3>
                  <span className="text-xs text-slate-400 shrink-0">
                    {edu.status}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1">{edu.institution}</p>
                <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                  {edu.highlights}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
