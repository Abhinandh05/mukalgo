import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
    title: "Contact",
    description: "Start planning your customized Kerala journey with MukalGo.",
};

const contacts = [
    { label: "Email", value: "jacobttc@gmail.com", icon: "✉️", href: "mailto:jacobttc@gmail.com" },
    { label: "India", value: "+91 9567951090", icon: "📞", href: "tel:+919567951090" },
    { label: "Qatar", value: "+974 70072815", icon: "📞", href: "tel:+97470072815" },
    { label: "WhatsApp", value: "+91 9567951090 / +974 70072815", icon: "💬", href: "https://wa.me/919567951090" },
];

export default function ContactPage() {
    return (
        <section className="py-24 px-6 min-h-screen" style={{ backgroundColor: "var(--color-bg)" }}>
            <div className="mx-auto max-w-6xl">
                <SectionTitle
                    tag="Inquire"
                    title="Start Planning Your Kerala Journey"
                    subtitle="Every journey begins with a conversation. Let us know your preferences and we will be in touch within 24 hours."
                    align="left"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-12">
                    {/* Contact sidebar */}
                    <div className="lg:col-span-4 space-y-6">
                        <div
                            className="p-8"
                            style={{
                                backgroundColor: "var(--color-primary)",
                                borderRadius: "var(--radius-card)",
                            }}
                        >
                            <h3 className="text-lg font-bold font-[family-name:var(--font-poppins)] mb-6 text-white">
                                Direct Contacts
                            </h3>
                            <div className="space-y-6">
                                {contacts.map((c) => (
                                    <div key={c.label}>
                                        <p className="text-xs uppercase tracking-widest font-bold mb-1"
                                            style={{ color: "rgba(255,255,255,0.6)" }}>
                                            {c.label}
                                        </p>
                                        <a href={c.href}
                                            target={c.href.startsWith("http") ? "_blank" : undefined}
                                            rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                            className="flex items-center gap-3 text-sm transition-opacity hover:opacity-80"
                                            style={{ color: "rgba(255,255,255,0.9)" }}>
                                            <span>{c.icon}</span> {c.value}
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div
                            className="p-8"
                            style={{
                                backgroundColor: "var(--color-surface)",
                                borderRadius: "var(--radius-card)",
                                border: "1px solid var(--color-border)",
                            }}
                        >
                            <h3 className="font-bold mb-2" style={{ color: "var(--color-fg)" }}>
                                Secure &amp; Private
                            </h3>
                            <p className="text-sm" style={{ color: "var(--color-muted)" }}>
                                Your information is strictly confidential. We reply promptly with a bespoke itinerary and pricing.
                            </p>
                        </div>
                    </div>

                    {/* Client-side form with email + WhatsApp submit */}
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}
