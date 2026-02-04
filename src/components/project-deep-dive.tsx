import { resumeData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

export const ProjectDeepDive = () => {
    return (
        <section className="py-20 px-6 lg:px-20" id="projects">
            <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="w-8 h-1 bg-cyan-500 rounded-full inline-block"></span>
                Project Deep Dive
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(0, 1fr)]">
                {resumeData.projects.map((project, idx) => (
                    <Card
                        key={idx}
                        className={`bg-slate-900/40 border-slate-800 hover:border-cyan-500/50 transition-colors group overflow-hidden flex flex-col ${idx === 0 ? "lg:col-span-2" : ""}`}
                    >
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <Badge variant="secondary" className="bg-slate-800 text-cyan-400 hover:bg-slate-700 mb-2 border-0">
                                        {project.tech}
                                    </Badge>
                                    <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors">
                                        {project.title}
                                    </CardTitle>
                                </div>
                                <ArrowUpRight className="text-slate-600 group-hover:text-cyan-400 transition-colors h-5 w-5" />
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription className="text-slate-400 text-base leading-relaxed">
                                {project.description}
                            </CardDescription>
                        </CardContent>
                        {/* Visual Flair filler for the bento feel */}
                        <div className="h-2 w-full bg-gradient-to-r from-transparent via-cyan-900/20 to-transparent mt-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Card>
                ))}

                {/* Placeholder for future deep dives */}
                <Card className="bg-slate-900/20 border-dashed border-slate-800 flex items-center justify-center p-6 text-slate-600 hover:border-slate-700 hover:text-slate-500 transition-colors cursor-pointer min-h-[200px]">
                    <span className="font-mono text-sm">+ Add Case Study</span>
                </Card>
            </div>
        </section>
    );
};
