/**
 * Curated destination images for the PackageCard carousel.
 *
 * Each destination maps to an array of { src, alt } objects representing
 * famous places / landmarks within that destination.
 *
 * Image URLs point to optimised Unsplash photos (w=800, q=80).
 */

export interface DestinationImage {
    src: string;
    alt: string;
}

export const destinationImages: Record<string, DestinationImage[]> = {
    Cochin: [
        {
            src: "/images/Cochin (Kochi).jpg",
            alt: "Cochin (Kochi)",
        },
        {
            src: "/images/Heritage Kochi walk.jpeg",
            alt: "Heritage Kochi walk, Fort Kochi",
        },
    ],
    Kumarakom: [
        {
            src: "/images/Shikkara boating on Vembanad Lake.webp",
            alt: "Vembanad Lake, Kumarakom",
        },
        {
            src: "/images/Kumarakom Bird Sanctuary.jpeg",
            alt: "Kumarakom Bird Sanctuary",
        },
        {
            src: "/images/Vaikom Temple visit.webp",
            alt: "Vaikom Temple visit",
        },
    ],
    Marari: [
        {
            src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80",
            alt: "Marari Beach Sunset",
        },
        {
            src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
            alt: "Marari Beach Shore",
        },
        {
            src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
            alt: "Fishing Boats, Marari",
        },
        {
            src: "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80",
            alt: "Marari Beach Palm Trees",
        },
    ],
    Kottayam: [
        {
            src: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800&q=80",
            alt: "Kottayam Backwaters",
        },
        {
            src: "/images/Vaikom Temple visit.webp",
            alt: "Thirunakkara Temple, Kottayam",
        },
        {
            src: "https://images.unsplash.com/photo-1584552532191-babfbddece2d?w=800&q=80",
            alt: "Rubber Plantations, Kottayam",
        },
    ],
    Alleppey: [
        {
            src: "/images/Alleppey (Alappuzha).jpg",
            alt: "Alleppey (Alappuzha)",
        },
        {
            src: "/images/Houseboat cruise in Alleppey.webp",
            alt: "Alleppey Houseboat Cruise",
        },
    ],
    Munnar: [
        {
            src: "/images/Munnar.webp",
            alt: "Munnar Tea Plantations",
        },
        {
            src: "/images/Munnar tea plantations & Echo Point.jpg",
            alt: "Munnar tea plantations & Echo Point",
        },
    ],
    Thekkady: [
        {
            src: "/images/Thekkady.jpg",
            alt: "Thekkady Spice Country",
        },
        {
            src: "/images/Periyar Wildlife Sanctuary.jpg",
            alt: "Periyar Wildlife Sanctuary",
        },
    ],
    Vagamon: [
        {
            src: "/images/Vagamon.jpg",
            alt: "Vagamon Green Hills",
        },
        {
            src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
            alt: "Vagamon Meadows",
        },
    ],
    Varkala: [
        {
            src: "/images/Varkala.jpeg",
            alt: "Varkala Cliff Beach",
        },
        {
            src: "/images/Varkala laterite cliff beaches.jpg",
            alt: "Varkala laterite cliff beaches",
        },
    ],
    Kovalam: [
        {
            src: "/images/Kovalam.webp",
            alt: "Lighthouse Beach, Kovalam",
        },
    ],
    Kanyakumari: [
        {
            src: "/images/Kanyakumari.jpeg",
            alt: "Kanyakumari",
        },
        {
            src: "/images/Kanyakumari tri-sea sunset.jpg",
            alt: "Kanyakumari tri-sea sunset",
        },
    ],
    Kannur: [
        {
            src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
            alt: "Payyambalam Beach, Kannur",
        },
        {
            src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80",
            alt: "St. Angelo Fort, Kannur",
        },
        {
            src: "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80",
            alt: "Muzhappilangad Drive-In Beach",
        },
        {
            src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
            alt: "Kannur Theyyam Festival",
        },
    ],
    Wayanad: [
        {
            src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
            alt: "Wayanad Lush Hills",
        },
        {
            src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
            alt: "Edakkal Caves, Wayanad",
        },
        {
            src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
            alt: "Chembra Peak, Wayanad",
        },
        {
            src: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
            alt: "Muthanga Wildlife Sanctuary",
        },
    ],
    Calicut: [
        {
            src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
            alt: "Beypore Beach, Calicut",
        },
        {
            src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80",
            alt: "Kozhikode Waterfront",
        },
        {
            src: "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80",
            alt: "Kappad Beach, Calicut",
        },
    ],
    Excellent: [
        {
            src: "/images/Houseboat cruise in Alleppey.webp",
            alt: "Houseboat cruise in Alleppey",
        },
        {
            src: "/images/Shikkara boating on Vembanad Lake.webp",
            alt: "Vembanad Lake Shikkara boating",
        },
        {
            src: "/images/Mango Meadows visit.jpeg",
            alt: "Mango Meadows visit",
        },
    ],
    Memorable: [
        {
            src: "/images/Houseboat cruise in Alleppey.webp",
            alt: "Houseboat cruise in Alleppey",
        },
        {
            src: "/images/Illikkal Kallu peak.jpg",
            alt: "Illikkal Kallu peak",
        },
        {
            src: "/images/Periyar Wildlife Sanctuary.jpg",
            alt: "Periyar Wildlife Sanctuary",
        },
    ],
    Wonderful: [
        {
            src: "/images/Periyar Wildlife Sanctuary.jpg",
            alt: "Periyar Wildlife Sanctuary",
        },
        {
            src: "/images/Munnar tea plantations & Echo Point.jpg",
            alt: "Munnar tea plantations & Echo Point",
        },
        {
            src: "/images/Shikkara boating on Vembanad Lake.webp",
            alt: "Shikkara boating",
        },
    ],
    Magnificent: [
        {
            src: "/images/Comprehensive hill station tour.jpg",
            alt: "Comprehensive hill station tour",
        },
        {
            src: "/images/Backwater immersion.jpg",
            alt: "Backwater immersion",
        },
        {
            src: "/images/Heritage Kochi walk.jpeg",
            alt: "Heritage Kochi walk",
        },
    ],
    CompleteKerala: [
        {
            src: "/images/Kanyakumari tri-sea sunset.jpg",
            alt: "Kanyakumari tri-sea sunset",
        },
        {
            src: "/images/Varkala laterite cliff beaches.jpg",
            alt: "Varkala laterite cliff beaches",
        },
        {
            src: "/images/Multi-day backwater journey.jpg",
            alt: "Multi-day backwater journey",
        },
    ],
    Honeymoon: [
        {
            src: "/images/Private houseboat overnight.jpg",
            alt: "Private houseboat overnight",
        },
        {
            src: "/images/Candlelit dinner.webp",
            alt: "Candlelit dinner",
        },
        {
            src: "/images/Spice plantation walk.jpg",
            alt: "Spice plantation walk",
        },
    ],
    Family: [
        {
            src: "/images/Tea museum visit.webp",
            alt: "Tea museum visit",
        },
        {
            src: "/images/Wildlife boat cruise.jpg",
            alt: "Wildlife boat cruise",
        },
        {
            src: "/images/Shikkara boating on Vembanad Lake.webp",
            alt: "Shikkara boat ride",
        },
    ],
    NorthKerala: [
        {
            src: "/images/Theyyam cultural performance.jpg",
            alt: "Theyyam cultural performance",
        },
        {
            src: "/images/Edakkal Caves exploration.jpg",
            alt: "Edakkal Caves exploration",
        },
        {
            src: "/images/Wayanad village walk.jpg",
            alt: "Wayanad village walk",
        },
    ],
};

/**
 * Given the destinations array from an Experience, collect all images
 * in order.  Falls back to a generic Kerala image when a destination
 * has no mapping.
 */
export function getImagesForExperience(destinations: string[]): DestinationImage[] {
    const images: DestinationImage[] = [];
    for (const dest of destinations) {
        const found = destinationImages[dest];
        if (found) {
            images.push(...found);
        }
    }
    // Always return at least one image
    if (images.length === 0) {
        images.push({
            src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
            alt: "Kerala, God's Own Country",
        });
    }
    return images;
}
