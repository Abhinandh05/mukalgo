"use client";

import { useState } from "react";
import Link from "next/link";
import type { Experience } from "@/constants/experiences";
import { getImagesForExperience, destinationImages } from "@/constants/destinationImages";

interface PackageCardProps {
    experience: Experience;
}

export default function PackageCard({ experience }: PackageCardProps) {
    const allImages = getImagesForExperience(experience.destinations);
    // For specific packages, only show curated images
    let images = allImages;
    if (experience.id === "lovely") {
        images = allImages.filter(img => img.src.startsWith("/images/"));
    } else if (experience.id === "excellent") {
        images = destinationImages["Excellent"] || allImages;
    } else if (experience.id === "memorable") {
        images = destinationImages["Memorable"] || allImages;
    } else if (experience.id === "wonderful") {
        images = destinationImages["Wonderful"] || allImages;
    } else if (experience.id === "magnificent") {
        images = destinationImages["Magnificent"] || allImages;
    } else if (experience.id === "complete-kerala") {
        images = destinationImages["CompleteKerala"] || allImages;
    } else if (experience.id === "honeymoon") {
        images = destinationImages["Honeymoon"] || allImages;
    } else if (experience.id === "family") {
        images = destinationImages["Family"] || allImages;
    } else if (experience.id === "north-kerala") {
        images = destinationImages["NorthKerala"] || allImages;
    }
    
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isImageLoading, setIsImageLoading] = useState(true);

    const nextSlide = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsImageLoading(true);
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsImageLoading(true);
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const setSlide = (e: React.MouseEvent, index: number) => {
        e.preventDefault();
        e.stopPropagation();
        if (index !== currentIndex) {
            setIsImageLoading(true);
            setCurrentIndex(index);
        }
    };

    return (
        <div
            className="group flex flex-col overflow-hidden transition-all duration-300 bg-white border h-full card-hover"
            style={{
                borderRadius: "var(--radius-card)",
                borderColor: "var(--color-border)",
                boxShadow: "var(--shadow-card)"
            }}
        >
            {/* Top Carousel Section */}
            <div className="carousel-container">
                {isImageLoading && (
                    <div className="image-loader-container">
                        <div className="image-spinner"></div>
                    </div>
                )}
                <div
                    className="carousel-track"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {images.map((img, idx) => (
                        <div key={idx} className="carousel-slide">
                            <img
                                src={img.src}
                                alt={img.alt}
                                className={`carousel-image ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
                                loading="lazy"
                                onLoad={() => {
                                    if (idx === currentIndex) setIsImageLoading(false);
                                }}
                            />
                            <div className="carousel-overlay" />
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="carousel-arrow carousel-arrow-left"
                            aria-label="Previous image"
                        >
                            &larr;
                        </button>
                        <button
                            onClick={nextSlide}
                            className="carousel-arrow carousel-arrow-right"
                            aria-label="Next image"
                        >
                            &rarr;
                        </button>
                    </>
                )}

                {/* Dot Indicators */}
                {images.length > 1 && (
                    <div className="carousel-dots">
                        {images.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={(e) => setSlide(e, idx)}
                                className={`carousel-dot ${currentIndex === idx ? "active" : ""}`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Card Body */}
            <div className="p-8 flex flex-col h-full">
                {/* Header */}
                <div className="mb-5">
                    <div className="flex justify-between items-start mb-2">
                        <span
                            className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                            style={{
                                backgroundColor: "rgba(14,165,164,0.08)",
                                color: "var(--color-primary)",
                                borderRadius: "999px",
                            }}
                        >
                            {experience.duration}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] font-medium text-gray-500">
                            <span className="text-[#FBBF24]">★</span>
                            <span>{experience.rating} ({experience.reviewsCount} Reviews)</span>
                        </div>
                    </div>
                    <h3 className="text-[22px] font-bold font-(family-name:--font-poppins) leading-tight mt-3"
                        style={{ color: "var(--color-fg)" }}>
                        {experience.title}
                    </h3>
                </div>

                {/* Description */}
                <p className="text-[15px] leading-relaxed mb-8 grow line-clamp-2"
                    style={{ color: "var(--color-muted)" }}>
                    {experience.shortDescription}
                </p>

                {/* Highlights */}
                <div className="mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400">
                        Experience Highlights
                    </h4>
                    <ul className="space-y-2.5">
                        {experience.highlights.slice(0, 3).map((highlight) => (
                            <li key={highlight} className="flex items-start gap-3 text-[13px]"
                                style={{ color: "#4B5563" }}>
                                <span className="shrink-0 w-1.5 h-1.5 rounded-full mt-1.5"
                                    style={{ backgroundColor: "var(--color-primary)" }}></span>
                                {highlight}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CTA Button */}
                <div className="flex justify-center mt-auto pt-4">
                    <Link
                        href="#itineraries"
                        className="w-full text-center px-6 py-4 text-[13px] font-bold uppercase tracking-widest transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-[0.98]"
                        style={{
                            backgroundColor: "var(--color-primary)",
                            color: "#ffffff",
                            borderRadius: "var(--radius-btn)",
                        }}
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
}

export function PackageCardSkeleton() {
    return (
        <div 
            className="flex flex-col overflow-hidden bg-white border border-gray-100 h-full"
            style={{ borderRadius: "20px" }}
        >
            <div className="skeleton-image skeleton" />
            <div className="p-7 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-16 h-4 skeleton rounded-full" />
                    <div className="w-20 h-4 skeleton rounded-full" />
                </div>
                <div className="w-3/4 h-6 skeleton mb-6" />
                <div className="w-full h-12 skeleton mb-8" />
                <div className="space-y-3 mb-8">
                    <div className="w-1/2 h-3 skeleton" />
                    <div className="w-full h-3 skeleton" />
                    <div className="w-full h-3 skeleton" />
                    <div className="w-2/3 h-3 skeleton" />
                </div>
                <div className="mt-auto">
                    <div className="w-full h-10 skeleton rounded-xl" />
                </div>
            </div>
        </div>
    );
}

