import { SKILLS_DATA } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-[#1F2633]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Skills
            </h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Practical tools and accounting knowledge without exaggerated proficiency claims.
            </p>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {SKILLS_DATA.map((skill) => (
              <div key={skill.id} className="pb-5 border-b border-[#1F2633]">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-medium text-white">
                    {skill.name}
                  </h3>
                  <span className="text-xs text-slate-400 shrink-0">
                    {skill.levelLabel}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  {skill.focus}
                </p>
                <div
                  className="mt-3 h-1 w-full rounded-full bg-[#1F2633] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={skill.proficiency}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} level`}
                >
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
