export interface TimelineEntry {
    id: string;
    year: string;
    title: string;
    description: string;
}

export const timelineEntries: TimelineEntry[] = [
    {
        id: "t1",
        year: "2020",
        title: "MukalGo Founded",
        description:
            "Two passionate developers began building websites from a home office with a single mission: make the web beautiful and accessible for every business.",
    },
    {
        id: "t2",
        year: "2021",
        title: "First 20 Clients",
        description:
            "Word-of-mouth growth brought our first milestones. We expanded to a small team, onboarded our 20th client, and launched our first SaaS product.",
    },
    {
        id: "t3",
        year: "2022",
        title: "UI/UX Practice Launch",
        description:
            "We formalised our design discipline, hired dedicated UX researchers, and released our internal design system — now used across all client projects.",
    },
    {
        id: "t4",
        year: "2023",
        title: "100+ Projects Delivered",
        description:
            "Crossed the 100-project milestone spanning e-commerce, SaaS dashboards, healthcare portals, and marketing sites across three continents.",
    },
    {
        id: "t5",
        year: "2024",
        title: "Enterprise Partnership",
        description:
            "Signed our first enterprise-level maintenance retainer and opened a dedicated support operations centre to serve clients with 24-hour SLAs.",
    },
    {
        id: "t6",
        year: "2025",
        title: "MukalGo 2.0",
        description:
            "Relaunched with a new brand, expanded service offering, and a crystal-clear vision: be the most trusted web partner for ambitious companies.",
    },
];
