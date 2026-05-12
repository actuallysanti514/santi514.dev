"use client";

import { motion } from "framer-motion";
import { FaCode, FaCube, FaPuzzlePiece } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import { FaRobot } from "react-icons/fa6";

export default function ProjectsSection() {
    return (
        <main className="px-6 max-w-7xl mx-auto pb-20">
            <motion.header
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                }}
                className="mb-16"
            >
                <h1 className="text-5xl md:text-6xl font-bold py-2 bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400 mb-4">
                    My Projects
                </h1>
                <p className="text-xl text-gray-400">
                    Some of the things I&apos;ve built, from Minecraft modifications to
                    full stack web applications. I always strive to make enjoyable
                    experiences.
                </p>
            </motion.header>

            <div className="space-y-20">
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaCube className="text-blue-500 text-2xl" />
                        <h2 className="text-3xl font-bold">Minecraft Mods</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ProjectCard
                            title="Packet Viewer"
                            description="A lightweight Minecraft Forge 1.8.9 mod designed to inspect Minecraft's protocol network packets in real-time."
                            tags={["Public", "Java", "Forge"]}
                            url="https://github.com/actuallysanti514/PacketViewer"
                            coverImage="https://i.imgur.com/wDhlI1q.png"
                        />
                        <ProjectCard
                            title="YouTuber Comissions"
                            description="A curated list of some of the YouTuber mod comissions I've done and/or participated in as a thirdparty in several studios through the years."
                            tags={["Private", "Java", "Forge", "Fabric"]}
                            coverImage="https://img.youtube.com/vi/jVzm-NSgODQ/maxresdefault.jpg"
                            media={[
                                // Ryguyrocky
                                { type: "youtube", url: "uz8g-HP0SYw" },
                                { type: "youtube", url: "jVzm-NSgODQ" },
                                { type: "youtube", url: "DidOAJ2hjPQ" },
                                { type: "youtube", url: "PYBfMs7C47I" },

                                // Silvio Gamer
                                { type: "youtube", url: "n4UsXwU5NCE" },
                                { type: "youtube", url: "q2gASoe6yeg" }
                            ]}
                        />
                    </div>
                </motion.section>

                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaPuzzlePiece className="text-purple-500 text-2xl" />
                        <h2 className="text-3xl font-bold">Minecraft Plugins</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ProjectCard
                            title="Hera"
                            description="Fully featured 1.8.9 Bed Wars plugin completely made from scratch, featuring a gameplay experience paired with the most popular servers. Alongside the plugin there's a Forge mod that aims to help admins with the process of configuring maps."
                            tags={[
                                "Private",
                                "Unfinished",
                                "Java",
                                "Spigot",
                                "NMS",
                                "Paper",
                                "MariaDB",
                                "MySQL",
                                "Forge"
                            ]}
                            coverImage="https://i.imgur.com/Tkxu1nv.jpeg"
                            media={[{ type: "youtube", url: "2TF7jPALiD0" }]}
                        />
                    </div>
                </motion.section>

                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaRobot className="text-purple-500 text-2xl" />
                        <h2 className="text-3xl font-bold">Discord Bots</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ProjectCard
                            title="Jinnie"
                            description="(Comissioned) Verified royal-themed K-pop card collecting bot which is based on the oldest member of BTS and BTS' lore."
                            tags={[
                                "Public",
                                "TypeScript",
                                "Discord.js",
                                "Canvas",
                                "MariaDB",
                                "MySQL"
                            ]}
                            coverImage="https://i.imgur.com/qhFIdjI.png"
                            url="https://top.gg/bot/1183156624400064613"
                        />
                    </div>
                </motion.section>

                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <FaCode className="text-emerald-500 text-2xl" />
                        <h2 className="text-3xl font-bold">Websites</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ProjectCard
                            title="frogline.dev"
                            description="A portfolio/presentation website comissioned by SrFrogline."
                            tags={[
                                "Private",
                                "Unreleased",
                                "TypeScript",
                                "Next.js",
                                "Tailwind",
                                "Framer Motion",
                                "Rust Actix"
                            ]}
                            coverImage="https://i.imgur.com/peI58P9.png"
                            media={[{ type: "youtube", url: "rKPq7ciY8KI" }]}
                        />
                        <ProjectCard
                            title="froglib.dev"
                            description="Store website for content creators comissioned by SrFrogline."
                            tags={[
                                "Public",
                                "Unreleased",
                                "TypeScript",
                                "Next.js",
                                "Tailwind",
                                "Framer Motion",
                                "Rust Actix",
                                "MongoDB"
                            ]}
                            coverImage="https://i.imgur.com/tcdAsQJ.png"
                            media={[{ type: "youtube", url: "BBBodZlBfhY" }]}
                        />
                        <ProjectCard
                            title="Personal Portfolio"
                            description="The website you are currently looking at."
                            tags={[
                                "Public",
                                "TypeScript",
                                "Next.js",
                                "Tailwind",
                                "Framer Motion"
                            ]}
                            url="https://github.com/actuallysanti514/santi514.dev"
                            coverImage="https://i.imgur.com/V5evUBp.png"
                        />
                    </div>
                </motion.section>
            </div>
        </main>
    );
}
