"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/experiences", label: "Experiences" },
    { href: "/destinations", label: "Destinations" },
    { href: "/services", label: "Services" },
    { href: "/stays", label: "Signature Stays" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header
            className="sticky top-0 z-50 w-full backdrop-blur-md border-b transition-shadow duration-300"
            style={{
                backgroundColor: "rgba(255,255,255,0.95)",
                borderColor: "var(--color-border)",
                boxShadow: "var(--shadow-navbar)",
            }}
        >
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link href="/" className="text-xl font-bold font-[family-name:var(--font-poppins)] flex items-center gap-1">
                    <span style={{ color: "var(--color-primary)" }}>Mukal</span>
                    <span style={{ color: "var(--color-fg)" }}>Go</span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden md:flex gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="text-sm font-medium transition-colors duration-200 relative"
                                style={{ color: "var(--color-muted)" }}
                                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-primary)")}
                                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* CTA button */}
                <Link
                    href="/contact"
                    className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:shadow-md"
                    style={{
                        backgroundColor: "var(--color-btn-primary)",
                        color: "var(--color-btn-primary-text)",
                        borderRadius: "var(--radius-btn)",
                    }}
                >
                    Book Now
                </Link>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden p-2 rounded-lg transition-colors"
                    style={{ color: "var(--color-fg)" }}
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile menu */}
            {open && (
                <div
                    className="md:hidden border-t px-6 py-6 flex flex-col gap-4 animate-slide-down"
                    style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-border)" }}
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="font-medium text-sm transition-colors py-1"
                            style={{ color: "var(--color-fg)" }}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-flex items-center justify-center px-6 py-3 text-sm font-semibold"
                        style={{
                            backgroundColor: "var(--color-btn-primary)",
                            color: "var(--color-btn-primary-text)",
                            borderRadius: "var(--radius-btn)",
                        }}
                    >
                        Book Now
                    </Link>
                </div>
            )}
        </header>
    );
}
