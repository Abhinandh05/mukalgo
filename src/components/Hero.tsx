"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const videos = [
    "/videos/allapy.mp4",
    "/videos/beach.mp4",
    "/videos/ground.mp4",
    "/videos/kovalam.mp4",
    "/videos/theyyam.mp4"
];

const VIDEO_SLUGS: Record<string, number> = {
    "alleppey": 0,
    "beach": 1,
    "backwaters": 0,
    "nature": 2,
    "kovalam": 3,
    "culture": 4,
    "theyyam": 4
};

interface HeroProps {
    headline?: string;
    subheadline?: string;
    videoSlug?: string;
}

export default function Hero({
    headline = "Discover Kerala Differently",
    subheadline = "Luxury Curated Travel Packages",
    videoSlug,
}: HeroProps) {
    const [currentVideoIndex, setCurrentVideoIndex] = useState(() => {
        if (videoSlug && VIDEO_SLUGS[videoSlug] !== undefined) {
            return VIDEO_SLUGS[videoSlug];
        }
        return 0;
    });
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    useEffect(() => {
        // Start the first video on mount
        if (videoRefs.current[0]) {
            videoRefs.current[0].play().catch(e => console.log("Initial play error:", e));
        }
    }, []);

    const handleVideoEnd = (index: number) => {
        const nextIndex = (index + 1) % videos.length;
        const nextVideo = videoRefs.current[nextIndex];
        
        if (nextVideo) {
            // Ensure the next video plays BEFORE we change the state
            nextVideo.currentTime = 0;
            const playPromise = nextVideo.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    setCurrentVideoIndex(nextIndex);
                }).catch(err => {
                    console.log("Play error during transition:", err);
                    setCurrentVideoIndex(nextIndex);
                });
            } else {
                setCurrentVideoIndex(nextIndex);
            }
        } else {
            setCurrentVideoIndex(nextIndex);
        }
    };

    return (
        <section
            className="relative w-full min-h-[95vh] flex items-center justify-center overflow-hidden bg-black"
        >
            {/* Video Background */}
            <div className="hero-video-container bg-black">
                {videos.map((video, index) => (
                    <video
                        key={video}
                        ref={(el) => {
                            videoRefs.current[index] = el;
                        }}
                        preload="auto"
                        muted
                        playsInline
                        onEnded={() => handleVideoEnd(index)}
                        poster={index === 0 ? "/images/Munnar.webp" : undefined}
                        className={`hero-video absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                            index === currentVideoIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                        style={{ backgroundColor: 'black' }}
                    >
                        <source src={video} type="video/mp4" />
                    </video>
                ))}
            </div>

            {/* Dark Overlay */}
            <div
                className="absolute inset-0 z-1 bg-black/40"
            />

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 text-center text-white flex flex-col items-center">
                <span className="text-white/80 font-bold uppercase tracking-[0.4em] mb-6 text-xs animate-fade-in">MukalGo Curator</span>
                
                <h1
                    className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-8"
                    style={{ animation: "fadeInUp 0.8s ease-out both" }}
                >
                    {headline}
                </h1>

                <p
                    className="mb-12 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed font-light text-white/90"
                    style={{ animation: "fadeInUp 0.8s ease-out 0.2s both" }}
                >
                    {subheadline}
                </p>

                <div
                    className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
                    style={{ animation: "fadeInUp 0.8s ease-out 0.4s both" }}
                >
                    <Link
                        href="/experiences"
                        className="w-full sm:w-auto px-12 py-5 text-[13px] uppercase tracking-widest font-bold shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
                        style={{
                            backgroundColor: "var(--color-primary)",
                            color: "white",
                            borderRadius: "var(--radius-btn)",
                        }}
                    >
                        Explore Immersion
                    </Link>
                </div>
            </div>
        </section>
    );
}
