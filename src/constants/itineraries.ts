export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Itinerary {
  id: string;
  name: string;
  duration: string;
  nights: number;
  days: number;
  category: "short" | "mid" | "long";
  itineraryDays: ItineraryDay[];
}

export const itineraries: Itinerary[] = [
  {
    id: "lovely",
    name: "Lovely Tour Package",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    category: "short",
    itineraryDays: [
      {
        day: 1,
        title: "Arrival At Cochin to Biki's Palm Villa",
        description:
          "Arrival at Cochin Airport/Railway Station. Meet our representative. Drive towards Biki's Palm Villa. Check In and enjoy the day at leisure.",
      },
      {
        day: 2,
        title: "Biki's Palm Villa",
        description:
          "After breakfast, Visit Vaikom Temple, Shikkara boating from Punnamada Jetty to Vembanad Lake, Kumarakom Bird Sanctuary, later Marari Beach. Head back 6:30 PM. Overnight stay at Biki's Palm Villa.",
      },
      {
        day: 3,
        title: "Biki's Palm Villa",
        description:
          "After breakfast, Visit Mango Meadows, Famous Church in Kuravilangad, Ettumanoor Temple, Kottayam Thirunakkara Mahadev Temple, Famous Church in Mannam. Overnight stay at Biki's Palm Villa.",
      },
      {
        day: 4,
        title: "Biki's Palm Villa to Cochin Departure",
        description:
          "After Breakfast, Check out from Hotel/Homestay. Departure to Cochin along with Enchanting Memories of Kerala.",
      },
    ],
  },
  {
    id: "excellent",
    name: "Excellent Tour Package",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    category: "short",
    itineraryDays: [
      {
        day: 1,
        title: "Arrival At Cochin to Biki's Palm Villa",
        description:
          "Arrival at Cochin Airport/Railway Station. Meet our representative. Drive towards Biki's Palm Villa. Check In and enjoy the day at leisure.",
      },
      {
        day: 2,
        title: "Biki's Palm Villa",
        description:
          "After breakfast, Visit Vaikom Temple and Kumarakom Bird Sanctuary, Shikkara boating from Punnamada Jetty to Vembanad Lake. Overnight stay at Biki's Palm Villa.",
      },
      {
        day: 3,
        title: "Biki's Palm Villa",
        description:
          "After breakfast, Visit Mango Meadows, Famous Church in Kuravilangad, Ettumanoor Temple, Kottayam Thirunakkara Mahadev Temple, Famous Church in Mannam. Overnight stay at Biki's Palm Villa.",
      },
      {
        day: 4,
        title: "Biki's Palm Villa to Marari Via Alleppey Sightseeing",
        description:
          "After breakfast, Check out from Biki's and drive towards Alleppey. Enjoy houseboat cruise in Alleppey. Overnight stay at Marari Beach Resort.",
      },
      {
        day: 5,
        title: "Marari",
        description:
          "After breakfast, Enjoy the leisure beach at Marari. Overnight stay at Marari.",
      },
      {
        day: 6,
        title: "Marari to Cochin Departure",
        description:
          "After Breakfast, Check out from Hotel/Homestay. Departure to Cochin along with Enchanting Memories of Kerala.",
      },
    ],
  },
  {
    id: "memorable",
    name: "Memorable Tour Package",
    duration: "11 Nights / 12 Days",
    nights: 11,
    days: 12,
    category: "mid",
    itineraryDays: [
      {
        day: 1,
        title: "Arrival At Cochin to Biki's Palm Villa",
        description:
          "Arrival at Cochin Airport/Railway Station. Meet our representative. Drive towards Biki's Palm Villa. Check In and enjoy the day at leisure.",
      },
      {
        day: 2,
        title: "Biki's Palm Villa",
        description:
          "After breakfast, Visit Vaikom Temple and Kumarakom Bird Sanctuary, Shikkara boating from Punnamada Jetty to Vembanad Lake. Overnight stay at Biki's Palm Villa.",
      },
      {
        day: 3,
        title: "Biki's Palm Villa",
        description:
          "After breakfast, Visit Mango Meadows, Ettumanoor Temple, Kottayam, Mannam and Famous Church in Kuravilangad. Overnight stay at Biki's Palm Villa.",
      },
      {
        day: 4,
        title: "Biki's Palm Villa to Marari Via Alleppey",
        description:
          "After breakfast, Check out from Biki's and drive towards Alleppey. Enjoy houseboat cruise in Alleppey. Overnight stay at Marari Beach Resort.",
      },
      {
        day: 5,
        title: "Marari",
        description:
          "After breakfast, Enjoy the leisure beach at Marari. Overnight stay at Marari.",
      },
      {
        day: 6,
        title: "Marari to Vagamon",
        description:
          "After breakfast, Check out and drive towards Vagamon. Enroute visit Illikkal Kallu (3500 ft above sea level) and Ilaveezhapoonchira. Check in at Vagamon and enjoy the day at leisure.",
      },
      {
        day: 7,
        title: "Vagamon",
        description:
          "After breakfast, explore Vagamon — the chain of three hills (Thangal Hill, Murugan Hill and Kurisumala). Visit the Kurisumala dairy farm and Kerala Livestock Board breeding centre. Overnight stay.",
      },
      {
        day: 8,
        title: "Vagamon to Thekkady",
        description:
          "After breakfast, check out and drive to Thekkady. Relax at the hotel. Overnight stay in Thekkady.",
      },
      {
        day: 9,
        title: "Thekkady",
        description:
          "After breakfast, sightseeing at Thekkady — the Periyar Wildlife Sanctuary (777 sq km, declared Tiger Reserve in 1978). Optional: Boating at Periyar Lake, Spice Plantation visit, Elephant Ride. Overnight stay.",
      },
      {
        day: 10,
        title: "Thekkady to Munnar",
        description:
          "After breakfast, check out and drive to Munnar (4 hrs). On arrival check into the hotel and relax. Optional spice plantation visit in the evening. Overnight stay.",
      },
      {
        day: 11,
        title: "Munnar",
        description:
          "After breakfast, local sightseeing — Mattupetty Dam, Kundale Lake, Echo Point, and Rajamalai (Nilgiri Tahr spotting). Munnar sits at 1600 m above sea level at the confluence of three mountain streams. Overnight stay.",
      },
      {
        day: 12,
        title: "Munnar to Cochin Departure",
        description:
          "After Breakfast, Check out from Hotel/Homestay. Departure to Cochin along with Enchanting Memories of Kerala.",
      },
    ],
  },
  {
    id: "wonderful",
    name: "Wonderful Tour Package",
    duration: "7 Nights / 8 Days",
    nights: 7,
    days: 8,
    category: "mid",
    itineraryDays: [
      {
        day: 1,
        title: "Arrival at Cochin",
        description:
          "Pick up from Cochin Airport / Ernakulam Railway Station. Afternoon sightseeing — Dutch Palace, Jewish Synagogue, St. Francis Church, Chinese Fishing Nets. Overnight stay in Cochin.",
      },
      {
        day: 2,
        title: "Cochin to Munnar",
        description:
          "After breakfast, drive to Munnar (4 hrs). Enjoy waterfalls and scenic spots en route. Check in and relax. Overnight stay at Munnar.",
      },
      {
        day: 3,
        title: "Munnar",
        description:
          "Mattupetty Dam, Kundale Lake, Echo Point, and Rajamalai (Nilgiri Tahr). Munnar is 1600 m above sea level. Overnight stay.",
      },
      {
        day: 4,
        title: "Munnar to Thekkady",
        description:
          "After breakfast, drive to Thekkady (4 hrs). Check in and relax. Optional spice plantation visit in the evening. Overnight stay.",
      },
      {
        day: 5,
        title: "Thekkady",
        description:
          "Sightseeing at Periyar Wildlife Sanctuary (777 sq km, Tiger Reserve since 1978). Optional: Boating, Spice Plantation, Elephant Ride. Overnight stay.",
      },
      {
        day: 6,
        title: "Thekkady to Biki's Palm Villa",
        description:
          "After breakfast, drive towards Biki's. Enroute visit Illikkal Kallu and Ilaveezhapoonchira. Check in and enjoy the day at leisure.",
      },
      {
        day: 7,
        title: "Biki's Palm Villa",
        description:
          "Vaikom Temple, Shikkara boating from Punnamada Jetty to Vembanad Lake, Kumarakom Bird Sanctuary, Marari Beach. Head back by 6:30 PM. Overnight stay.",
      },
      {
        day: 8,
        title: "Biki's Palm Villa to Cochin Departure",
        description:
          "After breakfast, Visit Mango Meadows, Ettumanoor Temple, Kottayam, Mannam and Famous Church in Kuravilangad. Departure to Cochin with enchanting memories of Kerala.",
      },
    ],
  },
  {
    id: "magnificent",
    name: "Magnificent Tour Package",
    duration: "12 Nights / 13 Days",
    nights: 12,
    days: 13,
    category: "long",
    itineraryDays: [
      {
        day: 1,
        title: "Cochin to Munnar",
        description:
          "Pick up from Cochin Airport / Ernakulam and drive to Munnar (4 hrs). Enjoy waterfalls and scenic spots en route. Check in and relax. Overnight stay at Munnar.",
      },
      {
        day: 2,
        title: "Munnar",
        description:
          "Mattupetty Dam, Kundale Lake, Echo Point, Rajamalai. Overnight stay.",
      },
      {
        day: 3,
        title: "Munnar to Thekkady",
        description:
          "Drive to Thekkady (4 hrs). Check in, relax, optional spice plantation. Overnight stay.",
      },
      {
        day: 4,
        title: "Thekkady",
        description:
          "Periyar Wildlife Sanctuary. Optional: Boating at Periyar Lake, Spice Plantation, Elephant Ride. Overnight stay.",
      },
      {
        day: 5,
        title: "Thekkady to Vagamon",
        description:
          "Drive to Vagamon. Check in and relax in this solitude hill station. Overnight stay.",
      },
      {
        day: 6,
        title: "Vagamon",
        description:
          "Explore three hills — Thangal, Murugan and Kurisumala. Visit the Kurisumala monastery dairy farm. Overnight stay.",
      },
      {
        day: 7,
        title: "Vagamon to Biki's Palm Villa",
        description:
          "Drive towards Biki's. Enroute visit Illikkal Kallu and Ilaveezhapoonchira. Check in and enjoy leisure.",
      },
      {
        day: 8,
        title: "Biki's Palm Villa",
        description:
          "Vaikom Temple, Kumarakom Bird Sanctuary, Shikkara boating on Vembanad Lake. Overnight stay.",
      },
      {
        day: 9,
        title: "Biki's Palm Villa",
        description:
          "Mango Meadows, Ettumanoor Temple, Kottayam, Mannam and Famous Church in Kuravilangad. Overnight stay.",
      },
      {
        day: 10,
        title: "Biki's Palm Villa to Alleppey or Marari",
        description:
          "Check out and drive to Alleppey. Enjoy houseboat cruise. Overnight stay at Marari Beach Resort.",
      },
      {
        day: 11,
        title: "Alleppey or Marari",
        description:
          "After breakfast, enjoy the leisure beach at Marari. Overnight stay.",
      },
      {
        day: 12,
        title: "Alleppey or Marari to Cochin",
        description:
          "Drive to Cochin. Afternoon sightseeing — Jewish Synagogue, St. Francis Church, Fort Kochi Chinese Fishing Nets. Overnight stay in Cochin.",
      },
      {
        day: 13,
        title: "Cochin Departure",
        description:
          "After Breakfast, Check out and Departure. Carry home the Enchanting Memories of Kerala.",
      },
    ],
  },
  {
    id: "complete-kerala",
    name: "Complete Kerala Tour Package",
    duration: "16 Nights / 17 Days",
    nights: 16,
    days: 17,
    category: "long",
    itineraryDays: [
      {
        day: 1,
        title: "Cochin to Munnar",
        description:
          "Pick up from Cochin Airport / Ernakulam. Drive to Munnar (4 hrs). Check in and relax. Overnight stay.",
      },
      {
        day: 2,
        title: "Munnar",
        description:
          "Mattupetty Dam, Kundale Lake, Echo Point, Rajamalai (Nilgiri Tahr). Overnight stay.",
      },
      {
        day: 3,
        title: "Munnar to Thekkady",
        description:
          "Drive to Thekkady (4 hrs). Check in, relax, optional spice plantation. Overnight stay.",
      },
      {
        day: 4,
        title: "Thekkady",
        description:
          "Periyar Wildlife Sanctuary (Tiger Reserve). Optional: Boating, Spice Plantation, Elephant Ride. Overnight stay.",
      },
      {
        day: 5,
        title: "Thekkady to Vagamon",
        description:
          "Drive to Vagamon. Check in and relax. Overnight stay.",
      },
      {
        day: 6,
        title: "Vagamon",
        description:
          "Explore Vagamon — Thangal, Murugan and Kurisumala hills; monastery dairy farm. Overnight stay.",
      },
      {
        day: 7,
        title: "Vagamon to Biki's Palm Villa",
        description:
          "Drive towards Biki's via Illikkal Kallu and Ilaveezhapoonchira. Check in and enjoy leisure.",
      },
      {
        day: 8,
        title: "Biki's Palm Villa",
        description:
          "Vaikom Temple, Kumarakom Bird Sanctuary, Shikkara boating on Vembanad Lake. Overnight stay.",
      },
      {
        day: 9,
        title: "Biki's Palm Villa",
        description:
          "Mango Meadows, Kuravilangad Church, Ettumanoor Temple, Kottayam Thirunakkara Temple, Mannam Church. Overnight stay.",
      },
      {
        day: 10,
        title: "Biki's Palm Villa to Alleppey or Marari",
        description:
          "Check out and drive to Alleppey. Houseboat cruise. Overnight stay at Marari Beach Resort.",
      },
      {
        day: 11,
        title: "Alleppey or Marari",
        description:
          "Enjoy the leisure beach at Marari. Overnight stay.",
      },
      {
        day: 12,
        title: "Alleppey or Marari to Varkala",
        description:
          "Drive to Varkala (3 hrs). Check in and relax. Overnight stay.",
      },
      {
        day: 13,
        title: "Varkala",
        description:
          "Papanasam Beach with its stunning red laterite cliffs, Janardhanaswamy Temple (13th century). Overnight stay.",
      },
      {
        day: 14,
        title: "Varkala to Kovalam",
        description:
          "Drive to Kovalam (~2 hrs). Check in and relax. Overnight stay.",
      },
      {
        day: 15,
        title: "Kovalam: Kanyakumari Excursion",
        description:
          "Drive to Kanyakumari (100 km, 3 hrs). Padmanabhapuram Palace, Sucheendram Temple, Devi Kanyakumari Temple, Vivekananda Memorial. Enjoy the sunset. Return to Kovalam.",
      },
      {
        day: 16,
        title: "Kovalam",
        description:
          "Trivandrum sightseeing — Padmanabha Swami Temple, Sri Chitra Art Gallery, Napier Museum and Zoo. Afternoon visit Poovar Golden Beach. Overnight stay in Kovalam.",
      },
      {
        day: 17,
        title: "Kovalam to Trivandrum Departure",
        description:
          "After Breakfast, Check out. Departure to Trivandrum along with Enchanting Memories of Kerala.",
      },
    ],
  },
  {
    id: "honeymoon",
    name: "Honeymoon Tour Package",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    category: "short",
    itineraryDays: [
      {
        day: 1,
        title: "Cochin to Thekkady",
        description:
          "Pick up from Cochin Airport / Ernakulam and drive to Thekkady. Check in, relax, optional spice plantation visit. Overnight stay.",
      },
      {
        day: 2,
        title: "Thekkady",
        description:
          "Sightseeing at Periyar Wildlife Sanctuary (777 sq km, Tiger Reserve). Optional: Boating at Periyar Lake, Spice Plantation, Elephant Ride. Overnight stay.",
      },
      {
        day: 3,
        title: "Alleppey",
        description:
          "Drive to Alleppey. Check in to an enchanting overnight backwater houseboat (check-in 12:30 PM). Cruise through paddy fields, ancient temples, coconut groves with meals served onboard. Overnight stay on the houseboat.",
      },
      {
        day: 4,
        title: "Alleppey Departure",
        description:
          "After breakfast, check out from the Houseboat and drive back home with beautiful memories.",
      },
    ],
  },
  {
    id: "family",
    name: "Family Tour Package",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    category: "short",
    itineraryDays: [
      {
        day: 1,
        title: "Cochin",
        description:
          "Arrive at Cochin Airport / Railway Station. Check in, then proceed for city tour — Dutch Palace, Jewish Synagogue, St. Francis Church, Santa Cruz Basilica, Marine Drive. Overnight stay in Cochin.",
      },
      {
        day: 2,
        title: "Cochin – Munnar",
        description:
          "Drive to Munnar (Nature Lover's Paradise, 1800 m above sea level). Enroute stop at Cheeyappara and Valara Waterfalls. Explore lush tea gardens. Check in and relax. Overnight stay.",
      },
      {
        day: 3,
        title: "Munnar Leisure Tour",
        description:
          "Mattupetty Dam, Kundala Dam, Eco Point (natural echo phenomenon), Tea Museum. Overnight stay at Munnar.",
      },
      {
        day: 4,
        title: "Munnar – Thekkady",
        description:
          "Drive to Thekkady. Guided spice plantation tour (tea, coffee, pepper, cardamom). Scenic boat cruise on Periyar Lake through the Tiger Reserve. Visit local spice market. Overnight stay.",
      },
      {
        day: 5,
        title: "Thekkady – Alleppey",
        description:
          "Drive to Alleppey — the Venice of the East. Serene backwaters, houseboat experiences, pristine beaches. Shikara boat cruise recommended. Overnight stay.",
      },
      {
        day: 6,
        title: "Alleppey – Cochin Departure",
        description:
          "After breakfast, proceed to Cochin Airport / Railway Station. Depart with cherished memories of an unforgettable Kerala experience.",
      },
    ],
  },
  {
    id: "north-kerala",
    name: "North Kerala Tour Package",
    duration: "7 Nights / 8 Days",
    nights: 7,
    days: 8,
    category: "mid",
    itineraryDays: [
      {
        day: 1,
        title: "Kannur",
        description:
          "Arrive at Kannur Airport. Meet representative and transfer to resort (1 hr drive). Day free at leisure. Overnight stay.",
      },
      {
        day: 2,
        title: "Kannur Sightseeing",
        description:
          "Drive to Valiyaparamba Beach (1 hr 15 min), then Kavvayi Backwaters (20 min). Afternoon: Parassinikkadavu Muthappan Temple (40 min) and Snake Park. Visit St. Angelo Fort. Evening stroll at Payyambalam Beach. Authentic Malabar dinner by the chef. Overnight stay.",
      },
      {
        day: 3,
        title: "Kannur to Wayanad",
        description:
          "After breakfast, check out and drive to Wayanad (4–5 hrs). Check in and relax. Afternoon guided village walk through a nearby tribal settlement. Overnight stay.",
      },
      {
        day: 4,
        title: "Wayanad",
        description:
          "Early 6:00 AM visit to Muthanga Wildlife Sanctuary. Return for breakfast. Then explore Edakkal Caves. Leisure afternoon. Evening interaction with the chef. Overnight stay.",
      },
      {
        day: 5,
        title: "Wayanad to Calicut",
        description:
          "After breakfast, drive to Calicut (3–4 hrs) through hairpin bends with beautiful hill views. Optional stop at Bee Craft Honey Museum. Check in. Visit Beypore Beach in the afternoon. Overnight stay.",
      },
      {
        day: 6,
        title: "Calicut to Cochin",
        description:
          "Visit Pazhassiraja Archaeological Museum. Check out and drive to Cochin (5.5–6.5 hrs). Check in and relax. Evening free. Overnight stay.",
      },
      {
        day: 7,
        title: "Cochin — Kumbalanghi & City Tour",
        description:
          "Visit Kumbalanghi (India's first model fisheries village). Country boat ride, crab farm, coir making, coconut leaf weaving, Chinese fishing nets. Traditional backwater lunch. Afternoon: Jewish Synagogue, St. Francis Church, Santa Cruz Basilica. Evening cultural performance at Greenix Fort Kochi. Overnight stay.",
      },
      {
        day: 8,
        title: "Cochin Departure",
        description:
          "Airport transfer arranged per flight schedule (approx. 1.5 hrs from hotel). Depart with fond memories of God's Own Country, Kerala.",
      },
    ],
  },
];
