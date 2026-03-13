"use client";

import { useState } from "react";

interface FormData {
    name: string;
    country: string;
    dates: string;
    guests: string;
    budget: string;
    interests: string;
    message: string;
}

const EMAIL = "jacobttc@gmail.com";
const WHATSAPP_NUMBER = "919567951090";

function buildBody(f: FormData): string {
    return [
        `Full Name: ${f.name || "-"}`,
        `Country of Residence: ${f.country || "-"}`,
        `Approximate Travel Dates: ${f.dates || "-"}`,
        `Number of Guests: ${f.guests || "-"}`,
        `Budget Range: ${f.budget || "-"}`,
        `Primary Interests: ${f.interests || "-"}`,
        ``,
        `Message:`,
        f.message || "-",
    ].join("\n");
}

export default function ContactForm() {
    const [form, setForm] = useState<FormData>({
        name: "", country: "", dates: "", guests: "",
        budget: "", interests: "", message: "",
    });

    const update = (key: keyof FormData) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setForm((prev) => ({ ...prev, [key]: e.target.value }));

    const handleEmail = () => {
        const subject = encodeURIComponent(`Kerala Tour Inquiry — ${form.name || "New Guest"}`);
        const body = encodeURIComponent(buildBody(form));
        window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_self");
    };

    const handleWhatsApp = () => {
        const text = encodeURIComponent(
            `*MukalGo Tour Inquiry*\n\n` + buildBody(form)
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
    };

    const inputClass = "w-full py-4 px-5 focus:outline-none transition-all duration-300 text-[14px] shadow-sm hover:shadow-md focus:shadow-md";
    const inputStyle = {
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-btn)",
        color: "var(--color-fg)",
        backgroundColor: "var(--color-bg)",
    };
    const labelClass = "text-xs font-bold uppercase tracking-widest";
    const labelStyle = { color: "var(--color-fg)" };

    return (
        <div
            className="lg:col-span-8 p-8 md:p-12 bg-white"
            style={{
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid var(--color-border)",
            }}
        >
            <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Full Name" labelClass={labelClass} labelStyle={labelStyle}>
                        <input type="text" placeholder="John Smith" className={inputClass} style={inputStyle} value={form.name} onChange={update("name")} />
                    </Field>
                    <Field label="Country of Residence" labelClass={labelClass} labelStyle={labelStyle}>
                        <input type="text" placeholder="United Kingdom" className={inputClass} style={inputStyle} value={form.country} onChange={update("country")} />
                    </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Approximate Travel Dates" labelClass={labelClass} labelStyle={labelStyle}>
                        <input type="text" placeholder="e.g. Nov 2026 - Dec 2026" className={inputClass} style={inputStyle} value={form.dates} onChange={update("dates")} />
                    </Field>
                    <Field label="Number of Guests" labelClass={labelClass} labelStyle={labelStyle}>
                        <input type="text" placeholder="2 Adults, 0 Children" className={inputClass} style={inputStyle} value={form.guests} onChange={update("guests")} />
                    </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Budget Range (USD/GBP/EUR)" labelClass={labelClass} labelStyle={labelStyle}>
                        <input type="text" placeholder="e.g. $3000 - $5000" className={inputClass} style={inputStyle} value={form.budget} onChange={update("budget")} />
                    </Field>
                    <Field label="Primary Interests" labelClass={labelClass} labelStyle={labelStyle}>
                        <input type="text" placeholder="Wildlife, Ayurveda, Heritage..." className={inputClass} style={inputStyle} value={form.interests} onChange={update("interests")} />
                    </Field>
                </div>

                <Field label="Special Requirements or Message" labelClass={labelClass} labelStyle={labelStyle}>
                    <textarea
                        rows={5}
                        placeholder="Tell us about the dream Kerala trip you have in mind..."
                        className={`${inputClass} resize-none`}
                        style={inputStyle}
                        value={form.message}
                        onChange={update("message")}
                    />
                </Field>

                {/* Submit buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <button
                        type="button"
                        onClick={handleEmail}
                        className="flex-1 px-8 py-4 text-[13px] uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        style={{
                            backgroundColor: "var(--color-btn-primary)",
                            color: "var(--color-btn-primary-text)",
                            borderRadius: "var(--radius-btn)",
                        }}
                    >
                        ✉️ Send via Email
                    </button>
                    <button
                        type="button"
                        onClick={handleWhatsApp}
                        className="flex-1 px-8 py-4 text-[13px] uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-2 bg-white"
                        style={{
                            borderColor: "var(--color-btn-primary)",
                            color: "var(--color-primary)",
                            borderRadius: "var(--radius-btn)",
                        }}
                    >
                        💬 Send via WhatsApp
                    </button>
                </div>
                <p className="text-xs mt-2" style={{ color: "var(--color-muted)" }}>
                    Clicking either button will open your email client or WhatsApp with the form details pre-filled.
                </p>
            </div>
        </div>
    );
}

function Field({ label, labelClass, labelStyle, children }: {
    label: string;
    labelClass: string;
    labelStyle: React.CSSProperties;
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-2">
            <label className={labelClass} style={labelStyle}>{label}</label>
            {children}
        </div>
    );
}
