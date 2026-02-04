import { resumeData } from "@/lib/data";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="border-t border-slate-900 bg-slate-950 py-12 px-6 lg:px-20" id="contact">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 className="text-lg font-semibold text-white">Akshay Revankar</h3>
                    <p className="text-slate-500 text-sm mt-1">
                        SoC Platform Architect & Strategic Software Professional
                    </p>
                </div>

                <div className="flex gap-6">
                    <Link href={`mailto:${resumeData.contact.email}`} className="text-slate-400 hover:text-cyan-400 transition-colors">
                        <Mail className="h-5 w-5" />
                        <span className="sr-only">Email</span>
                    </Link>
                    <Link href={resumeData.contact.linkedin} target="_blank" className="text-slate-400 hover:text-cyan-400 transition-colors">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                    </Link>
                    <Link href={resumeData.contact.github} target="_blank" className="text-slate-400 hover:text-cyan-400 transition-colors">
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                    </Link>
                </div>
            </div>
            <div className="mt-8 text-center text-xs text-slate-700 font-mono">
                © {new Date().getFullYear()} Akshay Revankar. Built with Next.js 15 & Tailwind.
            </div>
        </footer>
    );
};
