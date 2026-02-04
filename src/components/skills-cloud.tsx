"use client";

import { useState } from "react";
import { skillsCategories } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export const SkillsCloud = () => {
    const [activeCategory, setActiveCategory] = useState<string>("All");

    const allSkills = skillsCategories.flatMap(cat =>
        cat.skills.map(skill => ({ skill, category: cat.name }))
    );

    const filteredSkills = activeCategory === "All"
        ? allSkills
        : allSkills.filter(s => s.category === activeCategory);

    // Get unique category names + All
    const categories = ["All", ...skillsCategories.map(c => c.name)];

    return (
        <section className="py-20 px-6 lg:px-20 bg-slate-900/20" id="skills">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-cyan-500 rounded-full inline-block"></span>
                Technical Arsenal
            </h2>

            <div className="flex flex-wrap gap-2 mb-10">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                            activeCategory === cat
                                ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                                : "bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <motion.div
                layout
                className="flex flex-wrap gap-3"
            >
                <AnimatePresence mode='popLayout'>
                    {filteredSkills.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.2 }}
                            key={`${item.skill}-${item.category}`}
                        >
                            <Badge
                                variant="outline"
                                className="text-base py-2 px-4 border-slate-700 bg-slate-950/50 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default"
                            >
                                {item.skill}
                            </Badge>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    );
};
