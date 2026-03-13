export interface PricingPlan {
    id: string;
    name: string;
    price: string;
    period: string;
    tagline: string;
    features: string[];
    highlighted: boolean;
    cta: string;
}

export const pricingPlans: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter",
        price: "₹24,999",
        period: "project",
        tagline: "Perfect for small businesses getting online",
        highlighted: false,
        cta: "Get Started",
        features: [
            "Up to 5 pages",
            "Responsive design",
            "Contact form",
            "Basic SEO setup",
            "1 month free support",
        ],
    },
    {
        id: "growth",
        name: "Growth",
        price: "₹59,999",
        period: "project",
        tagline: "Ideal for growing brands & startups",
        highlighted: true,
        cta: "Start Growing",
        features: [
            "Up to 15 pages",
            "Custom UI/UX design",
            "CMS integration",
            "Performance optimisation",
            "3 months priority support",
        ],
    },
    {
        id: "enterprise",
        name: "Enterprise",
        price: "Custom",
        period: "",
        tagline: "Tailored solutions for complex needs",
        highlighted: false,
        cta: "Contact Us",
        features: [
            "Unlimited pages",
            "Full-stack web application",
            "Custom integrations",
            "Dedicated account manager",
            "12 months SLA support",
        ],
    },
];
