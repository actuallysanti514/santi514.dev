"use client";

import { FaDiscord, FaGithub } from "react-icons/fa";
import { socials } from "@/lib/socials";
import toast from "react-hot-toast";

export default function Footer() {
    const copyDiscord = () => {
        navigator.clipboard.writeText(socials.discord);
        toast.success("Copied to clipboard!");
    };

    return (
        <footer className="relative w-full py-10 px-6 border-t border-white/5 bg-black/20 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-blue-500/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
                <div className="flex items-center gap-8">
                    <a
                        href={socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300"
                        aria-label="GitHub"
                    >
                        <FaGithub size={18} className="transition-transform" />
                        <span className="text-sm font-medium">GitHub</span>
                    </a>
                    <button
                        onClick={copyDiscord}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 cursor-pointer"
                        aria-label="Discord"
                    >
                        <FaDiscord size={18} className="transition-transform" />
                        <span className="text-sm font-medium">Discord</span>
                    </button>
                </div>

                <div className="text-sm text-gray-500 font-medium tracking-wide">
                    Santiago Aranda © {new Date().getFullYear()}
                </div>
            </div>
        </footer>
    );
}
