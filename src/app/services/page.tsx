import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import SignatureSection from "@/components/SignatureSection";
import FeatureIconCard from "@/components/FeatureIconCard";
import { services } from "@/constants/services";

export const metadata: Metadata = {
    title: "Services",
    description: "Beyond itineraries: our luxury travel concierge and support services in Kerala.",
};

export default function ServicesPage() {
    return (
        <>
            <section className="py-24 px-6" style={{ backgroundColor: "var(--color-surface)" }}>
                <div className="mx-auto max-w-6xl">
                    <SectionTitle
                        tag="Concierge"
                        title="Beyond The Itinerary"
                        subtitle="The true luxury of travel is peace of mind. Our extended services ensure your time in Kerala is effortless."
                        align="center"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                        {services.map((svc) => (
                            <FeatureIconCard
                                key={svc.id}
                                title={svc.title}
                                description={svc.description}
                                icon={svc.icon}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <SignatureSection
                heading="Need Specialized Handling?"
                subtext="Whether it's a private helicopter transfer or dietary coordination across properties, our concierge handles it."
            />
        </>
    );
}
