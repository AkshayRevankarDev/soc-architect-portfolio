import { resumeData } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export const ImpactTimeline = () => {
    return (
        <section className="py-20 px-6 lg:px-20 relative" id="experience">
            <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="w-8 h-1 bg-cyan-500 rounded-full inline-block"></span>
                Experience Timeline
            </h2>

            <div className="relative border-l border-slate-800 ml-4 md:ml-10 space-y-12">
                {resumeData.experience.map((role, idx) => (
                    <div key={idx} className="relative pl-8 md:pl-12 group">
                        {/* Timeline Node */}
                        <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors duration-300 ring-4 ring-slate-950" />

                        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                            <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                {role.role}
                            </h3>
                            <span className="font-mono text-sm text-slate-500">{role.period}</span>
                        </div>

                        <div className="text-lg text-slate-400 font-medium mb-4">
                            {role.company} <span className="text-slate-600 mx-2">|</span> <span className="text-sm text-slate-500">{role.location}</span>
                        </div>

                        <ul className="space-y-3">
                            {role.highlights.map((point, i) => (
                                <li key={i} className="text-slate-300 flex items-start gap-3 text-sm md:text-base leading-relaxed group/item">
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-700 group-hover/item:bg-cyan-500/50 transition-colors shrink-0" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};
