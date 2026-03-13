export interface Stay {
    id: string;
    name: string;
    location: string;
    type: string;
    description: string;
    isSignature: boolean;
}

export const stays: Stay[] = [
    {
        id: "biki-palm-villa",
        name: "Biki's Palm Villa",
        location: "Alleppey Backwaters",
        type: "Signature Heritage Stay",
        description: "An exclusive, intimate heritage property resting on the edge of the backwaters. Offering personalized hosting, traditional architecture, and an unparalleled calm that mass resorts cannot replicate.",
        isSignature: true,
    },
    {
        id: "fort-kochi-heritage",
        name: "Partner Boutique Heritage Hotel",
        location: "Fort Kochi",
        type: "Restored Colonial Manor",
        description: "Step back in time in a masterfully restored sea-facing property that blends Dutch colonial charm with modern barefoot luxury.",
        isSignature: false,
    },
    {
        id: "munnar-tea-bungalow",
        name: "Partner Plantation Bungalow",
        location: "Munnar",
        type: "Planter's Estate",
        description: "Perched high amidst endless tea gardens, this historic bungalow offers roaring fireplaces, private chefs, and absolute mist-covered isolation.",
        isSignature: false,
    },
    {
        id: "thekkady-forest-lodge",
        name: "Partner Eco Suite",
        location: "Thekkady",
        type: "Rainforest Retreat",
        description: "Built with sustainable materials right on the periphery of the tiger reserve, letting you wake up to the sounds of the deep jungle.",
        isSignature: false,
    },
];
