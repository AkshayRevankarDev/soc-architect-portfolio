import { Button } from "@/components/ui/button";
import { Download, ChevronRight } from "lucide-react";
import Link from "next/link";
// import { resumeData } from "@/lib/data"; // Removed unused import
import Image from "next/image";

export const HeroSection = () => {
    return (
        <section className="relative min-h-[90vh] flex flex-col lg:flex-row items-center justify-center px-6 lg:px-20 pt-20 gap-12">

            {/* Text Content */}
            <div className="max-w-2xl space-y-8 flex-1">
                <div className="space-y-4">
                    <h2 className="text-cyan-400 font-mono tracking-widest text-sm uppercase">
                        Platform Engineer & Architect
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
                        Impact <span className="text-slate-500">at Scale.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 leading-relaxed">
                        Bridging the gap between silicon performance and software scalability.
                        Building high-throughput systems that define the future of compute.
                    </p>
                </div>

                {/* Quick Bio - Punchy Sentences */}
                <div className="border-l-2 border-cyan-500/50 pl-6 space-y-2 bg-slate-900/30 p-4 rounded-r-lg backdrop-blur-sm">
                    <p className="text-slate-300">
                        Strategic software professional with proven expertise in backend scalability and AI/ML data pipelines.
                    </p>
                    <p className="text-slate-300">
                        Specialized in optimizing throughput, database efficiency, and secure high-volume data processing.
                    </p>
                    <p className="text-slate-300">
                        Driving innovation in SoC Platform Architecture to integrate hardware performance with software agility.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                    <Button asChild size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-white border-0 font-semibold shadow-[0_0_20px_rgba(8,145,178,0.3)]">
                        <a href="/resume.pdf" download>
                            <Download className="mr-2 h-4 w-4" /> Download Resume
                        </a>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                        <Link href="#contact">
                            Contact Me <ChevronRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Profile Image */}
            <div className="relative flex-shrink-0 group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
                <div className="relative h-64 w-64 md:h-[26rem] md:w-80 rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-900 shadow-2xl">
                    <Image
                        src="/profile.png"
                        alt="Akshay Revankar"
                        fill
                        className="object-cover object-top"
                        priority
                    />
                </div>

                {/* Decorative corner accents to make it look like a chip */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-500/50 rounded-tl-lg" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-500/50 rounded-br-lg" />
            </div>

        </section>
    );
};
