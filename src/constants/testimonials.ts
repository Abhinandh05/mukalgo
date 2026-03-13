export interface Testimonial {
    id: string;
    name: string;
    country: string;
    quote: string;
}

export const testimonials: Testimonial[] = [
    {
        id: "t1",
        name: "Sarah & Mark",
        country: "United Kingdom",
        quote: "MukalGo didn't just book hotels; they curated an experience. Our stay at Biki's Palm Villa was the highlight of our 2 weeks in India. Truly exceptional hosting.",
    },
    {
        id: "t2",
        name: "Elena Rossi",
        country: "Italy",
        quote: "We wanted to avoid the crowded tourist traps. Experiencing the backwaters on a private, quiet boat and dining with a local family in Kochi was unforgettable.",
    },
    {
        id: "t3",
        name: "The Weber Family",
        country: "Germany",
        quote: "Traveling with two young children in Kerala sounded daunting, but the seamless chauffeurs and carefully selected boutique stays made it completely effortless and safe.",
    },
];
