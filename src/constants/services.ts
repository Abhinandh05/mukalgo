export interface TravelService {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export const services: TravelService[] = [
    {
        id: "chauffeur",
        title: "Private Chauffeur-Driven Vehicles",
        description: "Travel the winding roads of Kerala in absolute comfort with our experienced, English-speaking local drivers in premium maintained vehicles.",
        icon: "🚗",
    },
    {
        id: "airport",
        title: "Airport Meet & Greet",
        description: "Your seamless journey begins the moment you land. Our representatives ensure safe, hassle-free transfers straight to your first destination.",
        icon: "🛬",
    },
    {
        id: "honeymoon",
        title: "Honeymoon Experiences",
        description: "Romantic curations featuring private candlelit dinners, isolated treehouses, floral baths, and completely secluded houseboat cruises.",
        icon: "🥂",
    },
    {
        id: "culture",
        title: "Cultural Immersion",
        description: "Go beyond the surface. Share meals with local families, learn to cook Kerala cuisine, and witness private classical art performances.",
        icon: "🎭",
    },
    {
        id: "longstay",
        title: "Long-Stay Planning",
        description: "For digital nomads and slow travelers. We organize serviced villas, reliable internet, and long-term vehicular support.",
        icon: "🏡",
    },
    {
        id: "support",
        title: "24/7 Travel Assistance",
        description: "A dedicated concierge is always a WhatsApp message away to alter plans, recommend restaurants, or handle emergencies.",
        icon: "📱",
    },
];
