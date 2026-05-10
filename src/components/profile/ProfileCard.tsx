"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaDiscord, FaGithub } from "react-icons/fa";
import profile from "../../assets/profile.webp";
import { socials } from "../../lib/socials";
import { ProfileButton } from "./ProfileButton";

export default function ProfileCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                mass: 1,
            }}
            className="flex flex-col items-center gap-12 max-w-4xl w-full px-6"
        >
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
                <Image
                    src={profile}
                    className="relative w-40 h-40 md:w-56 md:h-56 rounded-full"
                    alt="Santiago Aranda"
                    draggable={false}
                />

                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4 justify-center md:justify-start">
                        <h1 className="text-5xl md:text-7xl font-bold py-2 bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400">
                            Santiago Aranda
                        </h1>
                    </div>
                    <p className="text-2xl md:text-3xl text-gray-400 font-medium">
                        Making cool stuff
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                            Full Stack
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                            Minecraft Mods
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                            Minecraft Plugins
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                            Discord Bots
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:flex sm:w-xl gap-4 w-full">
                <ProfileButton
                    label="GitHub"
                    icon={<FaGithub size={20} />}
                    action={{ type: "link", value: socials.github }}
                />
                <ProfileButton
                    label="Discord"
                    icon={<FaDiscord size={20} />}
                    action={{ type: "copy", value: socials.discord }}
                />
            </div>
        </motion.div>
    );
}
