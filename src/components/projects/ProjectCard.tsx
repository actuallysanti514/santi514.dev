"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
    FaChevronLeft,
    FaChevronRight,
    FaExternalLinkAlt,
    FaPlay,
    FaTimes,
} from "react-icons/fa";

interface MediaItem {
    type: "image" | "youtube";
    url: string;
}

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    url?: string;
    liveUrl?: string;
    coverImage: string;
    media?: MediaItem[];
}

export default function ProjectCard({
    title,
    description,
    tags,
    url,
    liveUrl,
    coverImage,
    media,
}: ProjectCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentMediaIndex(0);
    };

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeModal();
        };

        if (isModalOpen) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleEsc);
        } else {
            document.body.style.overflow = "unset";
        }

        return () => {
            document.body.style.overflow = "unset";
            window.removeEventListener("keydown", handleEsc);
        };
    }, [isModalOpen]);

    const nextMedia = () => {
        if (media) setCurrentMediaIndex((prev) => (prev + 1) % media.length);
    };

    const prevMedia = () => {
        if (media)
            setCurrentMediaIndex(
                (prev) => (prev - 1 + media.length) % media.length,
            );
    };

    const containerStyles = `bg-white/3 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300 flex flex-col group ${(media && media.length > 0) || url ? "cursor-pointer" : ""}`;

    const CardContent = (
        <>
            <div className="relative w-full h-48 overflow-hidden">
                <Image
                    src={coverImage}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {media && media.length > 0 && (
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full">
                            <FaPlay className="text-white ml-1" />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                    <div
                        className="flex gap-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {liveUrl && (
                            <a
                                href={liveUrl}
                                target="_blank"
                                className="p-2 hover:text-white text-gray-400 transition-colors"
                            >
                                <FaExternalLinkAlt size={18} />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                    {description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-gray-400"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </>
    );

    return (
        <>
            {media && media.length > 0 ? (
                <div
                    className={containerStyles}
                    onClick={() => setIsModalOpen(true)}
                >
                    {CardContent}
                </div>
            ) : url ? (
                <a href={url} target="_blank" className={containerStyles}>
                    {CardContent}
                </a>
            ) : (
                <div className={containerStyles}>{CardContent}</div>
            )}

            <AnimatePresence>
                {isModalOpen && media && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: 0.2,
                            ease: "easeOut",
                        }}
                        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-12"
                        onClick={closeModal}
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                                duration: 0.2,
                                ease: "easeOut",
                            }}
                            onClick={closeModal}
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-50 p-2"
                        >
                            <FaTimes size={24} />
                        </motion.button>

                        <div className="flex items-center justify-center gap-4 w-full h-full max-w-7xl mx-auto">
                            {media.length > 1 && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        prevMedia();
                                    }}
                                    className="shrink-0 bg-white/5 hover:bg-white/10 border border-white/10 p-3 md:p-4 rounded-full text-white transition-all z-10"
                                >
                                    <FaChevronLeft size={20} />
                                </button>
                            )}

                            <div
                                className="relative flex-1 max-w-5xl aspect-video flex items-center justify-center overflow-hidden"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentMediaIndex}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 600,
                                            damping: 60,
                                        }}
                                        className="w-full h-full flex items-center justify-center"
                                    >
                                        {media[currentMediaIndex].type ===
                                        "image" ? (
                                            <div className="relative w-full h-full">
                                                <Image
                                                    src={
                                                        media[currentMediaIndex]
                                                            .url
                                                    }
                                                    alt={`Media ${currentMediaIndex}`}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                        ) : (
                                            <iframe
                                                src={`https://www.youtube.com/embed/${media[currentMediaIndex].url}`}
                                                className="w-full h-full rounded-2xl shadow-2xl border border-white/10"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            ></iframe>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {media.length > 1 && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        nextMedia();
                                    }}
                                    className="shrink-0 bg-white/5 hover:bg-white/10 border border-white/10 p-3 md:p-4 rounded-full text-white transition-all z-10"
                                >
                                    <FaChevronRight size={20} />
                                </button>
                            )}
                        </div>

                        <div className="flex gap-2 mt-8">
                            {media.map((_, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={false}
                                    animate={{
                                        width:
                                            idx === currentMediaIndex ? 24 : 8,
                                        backgroundColor:
                                            idx === currentMediaIndex
                                                ? "rgba(255, 255, 255, 1)"
                                                : "rgba(255, 255, 255, 0.2)",
                                    }}
                                    className="h-2 rounded-full cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setCurrentMediaIndex(idx);
                                    }}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
