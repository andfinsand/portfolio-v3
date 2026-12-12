"use client"

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ProjectSlider, { TechnicalContent } from "./ProjectSlider"
import VideoModal from "./VideoModal";

type ProjectCardProps = {
    name: string;
    subtitle: string;
    thumbnail: string;
    demo: string;
    projectUrl: string;
    github: string;
    sourceNote?: string;
    description: string;
    technical: TechnicalContent;
    technologyBadge: string[];
    exampleImages: string;
};

export default function ProjectCard({ name, subtitle, thumbnail, demo, projectUrl, github, sourceNote, description, technical, technologyBadge, exampleImages }: ProjectCardProps) {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [showSlide, setShowSlide] = useState<boolean>(false);
    const [showVideo, setShowVideo] = useState(false);
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [supportsHover, setSupportsHover] = useState(false);
    const isVideoOnly = !projectUrl;
    const tooltip = isVideoOnly ? "Watch demo video" : "Visit live site";

    // Detect hover support
    useEffect(() => {
        const mediaQuery = window.matchMedia('(hover: hover)');
        setSupportsHover(mediaQuery.matches);

        // Listen for changes (rare, but covers dynamic input switches)
        const handleChange = () => setSupportsHover(mediaQuery.matches);
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Display slide
    const toggleSlider = () => {
        setShowSlide(!showSlide);
    }

    // Play video on hover and pause when hover is stopped
    const handleMouseEnter = () => {
        setShowVideo(true);
        if (videoRef.current && !isVideoPlaying) {
            videoRef.current.play();
            setIsVideoPlaying(true);
        }
    };

    const handleMouseLeave = () => {
        if (!showSlide) {
            setShowVideo(false);
        }
        if (videoRef.current && isVideoPlaying) {
            videoRef.current.pause();
            setIsVideoPlaying(false);
        }
    };

    // Opacity styling for video on hover
    const videoStyle = {
        opacity: showVideo ? 1 : 0,
        transition: "opacity 100ms",
        zIndex: showVideo ? 2 : 1,
    };

    return (
        <>
            {/* Consider 320px or 358px height for modern appearance */}
            <div className="relative flex justify-center overflow-hidden rounded-3xl bg-[#1B1A1F] w-full h-[380px] md:h-[435px] p-2 sm:p-4">

                {/* Thumbnail and video layer */}
                <div
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative w-full h-full"
                >

                    {/* Link to project layer */}
                    {(() => {
                        const layerClasses = "flex w-full h-[calc(80%+5px)] md:h-[calc(80%+17px)]";
                        const layerContents = (
                            <>
                                {/* Video */}
                                {supportsHover && (
                                    <video
                                        loop
                                        muted
                                        preload="metadata"
                                        ref={videoRef}
                                        style={videoStyle}
                                        className="absolute inset-0 object-cover rounded-2xl w-full h-[calc(80%+5px)] md:h-[calc(80%+17px)]"
                                    >
                                        <source
                                            src={demo}
                                            type="video/mp4"
                                        />
                                    </video>
                                )}

                                {/* Image */}
                                <Image
                                    src={thumbnail}
                                    alt="Project logo"
                                    width={548}
                                    height={475}
                                    sizes="(max-width: 768px) 100vw, 548px"
                                    className="absolute inset-0 object-cover h-[calc(80%+5px)] md:h-[calc(80%+17px)] rounded-2xl w-full"
                                />
                            </>
                        );

                        return isVideoOnly ? (
                            <button
                                type="button"
                                onClick={() => setShowVideoModal(true)}
                                title={tooltip}
                                aria-label={`Play ${name} demo video`}
                                className={`${layerClasses} cursor-pointer`}
                            >
                                {layerContents}
                            </button>
                        ) : (
                            <a
                                href={projectUrl}
                                title={tooltip}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={layerClasses}
                            >
                                {layerContents}
                            </a>
                        );
                    })()}
                </div>

                {/* Project information slide */}
                <ProjectSlider
                    showSlide={showSlide}
                    toggleSlider={toggleSlider}
                    onPlayVideo={() => setShowVideoModal(true)}
                    name={name}
                    subtitle={subtitle}
                    projectUrl={projectUrl}
                    github={github}
                    sourceNote={sourceNote}
                    description={description}
                    technical={technical}
                    technologyBadge={technologyBadge}
                    exampleImages={exampleImages}
                />
            </div>

            {isVideoOnly && (
                <VideoModal
                    open={showVideoModal}
                    onClose={() => setShowVideoModal(false)}
                    src={demo}
                    title={name}
                />
            )}
        </>
    );
}
