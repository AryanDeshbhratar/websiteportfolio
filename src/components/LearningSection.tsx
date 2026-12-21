import { LEARNING_DATA } from '../data/portfolioData';

export function LearningSection() {
  return (
    <section id="learning" className="py-16 sm:py-20 border-t border-[#1F2633]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Learning
            </h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Ongoing practice areas. Certificates will be listed only once completed.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#1F2633]">
            {LEARNING_DATA.map((item) => (
              <div
                key={item.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
              >
                <div>
                  <h3 className="text-sm font-medium text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400 mt-0.5">{item.focus}</p>
                </div>
                <span className="text-xs text-blue-400 shrink-0 sm:pl-4">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
