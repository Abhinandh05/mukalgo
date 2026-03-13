export interface Destination {
    id: string;
    name: string;
    overview: string;
    bestTime: string;
    highlights: string[];
}

export const destinations: Destination[] = [
    {
        id: "cochin",
        name: "Cochin (Kochi)",
        overview: "A vibrant blend of medieval Portugal, Holland, and an English village grafted onto the tropical Malabar Coast.",
        bestTime: "October to March",
        highlights: ["Chinese Fishing Nets", "Jew Town & Synagogue", "Mattancherry Palace", "Kathakali centers"],
    },
    {
        id: "munnar",
        name: "Munnar",
        overview: "Endless expanses of tea plantations, pristine valleys, and mountains covered in exotic flora.",
        bestTime: "September to March",
        highlights: ["Eravikulam National Park", "Tea Museum", "Mattupetty Dam", "Echo Point"],
    },
    {
        id: "thekkady",
        name: "Thekkady",
        overview: "The heart of spice country and home to the renowned Periyar Tiger Reserve.",
        bestTime: "October to February",
        highlights: ["Periyar Lake boating", "Spice plantation tours", "Elephant experiences", "Jungle patrol"],
    },
    {
        id: "kumarakom",
        name: "Kumarakom",
        overview: "A sleepy little cluster of islands on the Vembanad Lake, famous for its bird sanctuary and luxury resorts.",
        bestTime: "November to February",
        highlights: ["Kumarakom Bird Sanctuary", "Vembanad Lake kayaking", "Village life experience", "Ayurvedic spas"],
    },
    {
        id: "alleppey",
        name: "Alleppey (Alappuzha)",
        overview: "The 'Venice of the East', known globally for its vast network of navigable backwaters and houseboats.",
        bestTime: "August to March",
        highlights: ["Overnight Houseboat cruises", "Paddy field walks", "Coir village tours", "Marari beach nearby"],
    },
    {
        id: "vagamon",
        name: "Vagamon",
        overview: "A truly offbeat hill station characterized by pine forests, rolling meadows, and a cool climate.",
        bestTime: "March to May, September to Jan",
        highlights: ["Pine valley", "Vagamon Meadows", "Paragliding (seasonal)", "Kurisumala Ashram"],
    },
    {
        id: "varkala",
        name: "Varkala",
        overview: "The only place in southern Kerala where cliffs are found adjacent to the Arabian Sea.",
        bestTime: "October to March",
        highlights: ["Varkala Cliff and Beach", "Janardanaswamy Temple", "Sivagiri Mutt", "Surfing"],
    },
    {
        id: "kovalam",
        name: "Kovalam",
        overview: "An internationally renowned beach destination with three adjacent crescent beaches.",
        bestTime: "September to March",
        highlights: ["Lighthouse Beach", "Hawah Beach", "Ayurvedic massage centers", "Vizhinjam Marine Aquarium"],
    },
    {
        id: "kanyakumari",
        name: "Kanyakumari",
        overview: "The southernmost tip of peninsular India where the Arabian Sea, the Bay of Bengal, and the Indian Ocean meet.",
        bestTime: "October to March",
        highlights: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Sunset/Sunrise view", "Bhagavathy Amman Temple"],
    },
];
