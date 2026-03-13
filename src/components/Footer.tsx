"use client";

import Link from "next/link";
import { Mail, Phone, MessageCircle, Facebook, Instagram, Twitter } from "lucide-react";

/**
 * Footer Component
 * Revamped with a premium, boutique aesthetic for MukalGo.
 * Following the brand's 'Deep Earthy Teal' and 'Soft Warm Sand' palette.
 */

const quickLinks = [
    { href: "/experiences", label: "Experiences" },
    { href: "/destinations", label: "Destinations" },
    { href: "/stays", label: "Signature Stays" },
    { href: "/about", label: "About MukalGo" },
];

const guestPolicies = [
    { href: "/contact", label: "FAQ" },
    { href: "#", label: "Terms & Conditions" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Cancellation Policy" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="w-full mt-auto" style={{ backgroundColor: "var(--color-surface)", borderTop: "1px solid var(--color-border)" }}>
            <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                
                {/* Brand Identity */}
                <div className="flex flex-col gap-6 lg:max-w-xs">
                    <Link href="/" className="inline-block">
                        <span className="text-3xl font-bold tracking-tight">
                            <span style={{ color: "var(--color-primary)" }}>Mukal</span>
                            <span style={{ color: "var(--color-fg)" }}>Go</span>
                        </span>
                    </Link>
                    <p className="text-[15px] leading-relaxed font-sans" style={{ color: "var(--color-muted)" }}>
                        Boutique Kerala specialist offering immersive, curated journeys — beyond generic travel packages.
                    </p>
                    
                    {/* Social Links */}
                    <div className="flex items-center gap-4 pt-2">
                        {[
                            { icon: Facebook, label: "Facebook" },
                            { icon: Instagram, label: "Instagram" },
                            { icon: Twitter, label: "Twitter" }
                        ].map((social) => (
                            <a 
                                key={social.label}
                                href="#" 
                                aria-label={social.label} 
                                className="group w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300"
                                style={{ backgroundColor: "rgba(7, 94, 84, 0.05)", color: "var(--color-primary)" }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.backgroundColor = "var(--color-primary)";
                                    e.currentTarget.style.color = "#fff";
                                    e.currentTarget.style.transform = "translateY(-3px)";
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.backgroundColor = "rgba(7, 94, 84, 0.05)";
                                    e.currentTarget.style.color = "var(--color-primary)";
                                    e.currentTarget.style.transform = "translateY(0)";
                                }}
                            >
                                <social.icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Explore Links */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-sm font-bold uppercase tracking-[0.15em] font-sans" style={{ color: "var(--color-fg)" }}>
                        Explore
                    </h3>
                    <ul className="flex flex-col gap-4">
                        {quickLinks.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    href={link.href}
                                    className="text-[15px] font-sans transition-all duration-200 hover:translate-x-1"
                                    style={{ color: "var(--color-muted)" }}
                                    onMouseEnter={e => e.currentTarget.style.color = "var(--color-primary)"}
                                    onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Guest Policies */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-sm font-bold uppercase tracking-[0.15em] font-sans" style={{ color: "var(--color-fg)" }}>
                        Guest Policies
                    </h3>
                    <ul className="flex flex-col gap-4">
                        {guestPolicies.map((link) => (
                            <li key={link.label}>
                                <Link 
                                    href={link.href}
                                    className="text-[15px] font-sans transition-all duration-200 hover:translate-x-1"
                                    style={{ color: "var(--color-muted)" }}
                                    onMouseEnter={e => e.currentTarget.style.color = "var(--color-primary)"}
                                    onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Information */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-sm font-bold uppercase tracking-[0.15em] font-sans" style={{ color: "var(--color-fg)" }}>
                        Contact Us
                    </h3>
                    <div className="flex flex-col gap-5 text-[15px] font-sans">
                        <a 
                            href="mailto:jacobttc@gmail.com"
                            className="group flex items-center gap-3 transition-colors duration-200"
                            style={{ color: "var(--color-muted)" }}
                            onMouseEnter={e => e.currentTarget.style.color = "var(--color-primary)"}
                            onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"}
                        >
                            <Mail size={18} strokeWidth={1.5} className="shrink-0" />
                            <span>jacobttc@gmail.com</span>
                        </a>
                        
                        <div className="flex flex-col gap-3">
                            <a 
                                href="tel:+919567951090"
                                className="group flex items-start gap-3 transition-colors duration-200"
                                style={{ color: "var(--color-muted)" }}
                                onMouseEnter={e => e.currentTarget.style.color = "var(--color-primary)"}
                                onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"}
                            >
                                <Phone size={18} strokeWidth={1.5} className="mt-1 shrink-0" />
                                <div className="flex flex-col">
                                    <span>+91 9567951090</span>
                                    <span className="text-xs opacity-60">(India)</span>
                                </div>
                            </a>
                            
                            <a 
                                href="tel:+97470072815"
                                className="group flex items-start gap-3 transition-colors duration-200"
                                style={{ color: "var(--color-muted)" }}
                                onMouseEnter={e => e.currentTarget.style.color = "var(--color-primary)"}
                                onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"}
                            >
                                <Phone size={18} strokeWidth={1.5} className="mt-1 shrink-0" />
                                <div className="flex flex-col">
                                    <span>+974 70072815</span>
                                    <span className="text-xs opacity-60">(Qatar)</span>
                                </div>
                            </a>
                        </div>

                        <a 
                            href="https://wa.me/919567951090" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium shadow-sm transition-all duration-300 hover:shadow-md active:scale-95"
                            style={{ backgroundColor: "var(--color-primary)", color: "#FFFFFF" }}
                        >
                            <MessageCircle size={18} color="#FFFFFF" fill="#FFFFFF" />
                            <span style={{ color: "#FFFFFF" }}>WhatsApp Us</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="py-8" style={{ borderTop: "1px solid var(--color-border)" }}>
                <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs font-sans text-center md:text-left" style={{ color: "var(--color-muted)" }}>
                        © {year} MukalGo Kerala Retreats. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-xs font-sans hover:text-black transition-colors" style={{ color: "var(--color-muted)" }}>Privacy</Link>
                        <Link href="#" className="text-xs font-sans hover:text-black transition-colors" style={{ color: "var(--color-muted)" }}>Terms</Link>
                        <Link href="#" className="text-xs font-sans hover:text-black transition-colors" style={{ color: "var(--color-muted)" }}>Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
