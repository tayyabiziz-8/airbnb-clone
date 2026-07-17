import img1 from "../assets/image7.jpg";
import img2 from "../assets/image8.jpg";
import img3 from "../assets/image9.jpg";
import img4 from "../assets/image10.jpg";
import img5 from "../assets/image11.jpg";
import img6 from "../assets/image12.jpg";

const cardData1 = [
  {
    id: 1,
    image: img1,
    images: [img1, img2, img3, img4],

    title: "Go backstage at Lollapalooza",
    subtitle:
      "Get exclusive backstage access and experience one of the world's biggest music festivals from the inside.",

    city: "Chicago",
    category: "Music",

    price: "From $75 / guest",
    pricePerGuest: 75,

    rating: 5.0,
    reviews: 128,

    original: true,
    liked: false,

    host: {
      name: "Sarah Collins",
      role: "Music Producer",
      partnership: "Lollapalooza",
    },

    venue: {
      name: "Grant Park",
      city: "Chicago",
      region: "Illinois",
    },

    highlights: [
      {
        title: "What's included",
        description: "Festival entry and backstage access",
      },
      {
        title: "Exclusive experience",
        description: "Meet artists and crew members",
      },
      {
        title: "Airbnb Original",
        description: "Created exclusively for Airbnb guests",
      },
    ],

    description:
      "Go behind the scenes of one of the world's biggest music festivals. Meet industry professionals, explore backstage areas, and enjoy premium viewing spots that most attendees never get to see.",

    itinerary: [
      {
        image: img2,
        title: "Meet your host",
        description:
          "Get introduced to the festival and learn how the day will unfold.",
      },
      {
        image: img3,
        title: "Explore backstage",
        description:
          "Visit preparation areas, production spaces and crew zones.",
      },
      {
        image: img4,
        title: "Watch the performances",
        description:
          "Enjoy premium views of the artists from exclusive locations.",
      },
      {
        image: img5,
        title: "Meet the team",
        description:
          "Chat with people who help make the festival happen.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Friday, July 24",
        time: "6:30 PM – 9:00 PM",
        spots: 4,
        limited: true,
      },
      {
        id: 2,
        date: "Saturday, July 25",
        time: "12:00 PM – 2:30 PM",
        spots: 9,
        limited: false,
      },
    ],
  },

  {
    id: 2,
    image: img2,
    images: [img2, img3, img4, img5],

    title: "Play a match with soccer pros",
    subtitle:
      "Train and compete alongside former professional football players in Barcelona.",

    city: "Barcelona",
    category: "Sports",

    price: "From $250 / guest",
    pricePerGuest: 250,

    rating: 4.9,
    reviews: 74,

    original: true,
    liked: false,

    host: {
      name: "Carlos Rivera",
      role: "Former La Liga Player",
      partnership: "FC Legends",
    },

    venue: {
      name: "Olympic Stadium",
      city: "Barcelona",
      region: "Catalonia",
    },

    highlights: [
      {
        title: "What's included",
        description: "Training session and football equipment",
      },
      {
        title: "Professional coaching",
        description: "Learn directly from former professionals",
      },
      {
        title: "Airbnb Original",
        description: "Designed exclusively for Airbnb guests",
      },
    ],

    description:
      "Train with former professionals and enjoy an unforgettable football experience in Barcelona. Practice drills, improve your skills and play a full match.",

    itinerary: [
      {
        image: img3,
        title: "Warm up with the pros",
        description: "Stretch and prepare for the session.",
      },
      {
        image: img4,
        title: "Professional training",
        description: "Learn techniques used at the highest level.",
      },
      {
        image: img5,
        title: "Play a match",
        description: "Compete alongside your hosts.",
      },
      {
        image: img6,
        title: "Photos and meet-up",
        description: "Take pictures and chat with the players.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Saturday, July 25",
        time: "10:00 AM – 1:00 PM",
        spots: 5,
        limited: true,
      },
    ],
  },

  {
    id: 3,
    image: img3,
    images: [img3, img4, img5, img6],

    title: "FIFA World Cup 26 fan night",
    subtitle:
      "Celebrate football with fans from around the world during a special World Cup event.",

    city: "New York",
    category: "Sports",

    price: "From $50 / guest",
    pricePerGuest: 50,

    rating: 5.0,
    reviews: 53,

    original: false,
    liked: false,

    host: {
      name: "Michael Brown",
      role: "Sports Journalist",
      partnership: "FIFA Fan Club",
    },

    venue: {
      name: "Fan Arena",
      city: "New York",
      region: "New York",
    },

    highlights: [
      {
        title: "What's included",
        description: "Food, drinks and fan merchandise",
      },
      {
        title: "Watch party",
        description: "Enjoy the match with supporters worldwide",
      },
      {
        title: "Community experience",
        description: "Meet football fans from different countries",
      },
    ],

    description:
      "Join fans from around the globe for a memorable football celebration with food, games and entertainment.",

    itinerary: [
      {
        image: img4,
        title: "Meet fellow fans",
        description: "Get to know supporters from different countries.",
      },
      {
        image: img5,
        title: "Pre-match entertainment",
        description: "Games and activities before kickoff.",
      },
      {
        image: img6,
        title: "Watch the match",
        description: "Experience the atmosphere together.",
      },
      {
        image: img1,
        title: "Celebrate afterwards",
        description: "Continue the night with music and celebrations.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Sunday, July 26",
        time: "7:00 PM – 11:00 PM",
        spots: 18,
        limited: false,
      },
    ],
  },

  {
    id: 4,
    image: img4,
    images: [img4, img5, img6, img1],

    title: "Tour de-France inspired tasting menu",
    subtitle:
      "Reserve your seat for a six-course tasting menu hosted by Michelin-starred chef Greg Marchand.",

    city: "Paris",
    category: "Dining",

    price: "From $115 / guest",
    pricePerGuest: 115,

    rating: 4.7,
    reviews: 142,

    original: true,
    liked: false,

    host: {
      name: "Greg Marchand",
      role: "Chef",
      partnership: "Chef's Table",
    },

    venue: {
      name: "Frenchie",
      city: "Paris",
      region: "Île-de-France",
    },

    highlights: [
      {
        title: "What's included",
        description: "A full meal and specialty drinks",
      },
      {
        title: "Tour de France experience",
        description: "Inspired by the famous cycling event",
      },
      {
        title: "Airbnb Original",
        description:
          "Designed exclusively by Greg Marchand for Airbnb",
      },
    ],

    description:
      "Celebrate the Tour de France with a menu inspired by the regions and flavors of France, paired with carefully selected drinks.",

    itinerary: [
      {
        image: img5,
        title: "Settle in with a drink",
        description:
          "Step inside Frenchie's intimate dining room.",
      },
      {
        image: img6,
        title: "Meet chef Greg Marchand",
        description:
          "Hear insights into the seasonal menu and inspiration.",
      },
      {
        image: img1,
        title: "Taste regional dishes",
        description:
          "Explore flavors from across France.",
      },
      {
        image: img2,
        title: "Celebrate with dessert",
        description:
          "Finish the evening with a special finale.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Friday, July 24",
        time: "6:30 PM – 9:00 PM",
        spots: 4,
        limited: true,
      },
      {
        id: 2,
        date: "Saturday, July 25",
        time: "12:00 PM – 2:30 PM",
        spots: 9,
        limited: false,
      },
    ],
  },

  {
    id: 5,
    image: img5,
    images: [img5, img6, img1, img2],

    title: "Carve marble with a third-generation sculptor",
    subtitle:
      "Learn marble carving techniques from a family of master sculptors in Florence.",

    city: "Florence",
    category: "Art",

    price: "From $69 / guest",
    pricePerGuest: 69,

    rating: 4.5,
    reviews: 31,

    original: true,
    liked: false,

    host: {
      name: "Luca Bianchi",
      role: "Master Sculptor",
      partnership: "Bianchi Atelier",
    },

    venue: {
      name: "Historic Workshop",
      city: "Florence",
      region: "Tuscany",
    },

    highlights: [
      {
        title: "What's included",
        description: "Materials and tools provided",
      },
      {
        title: "Hands-on learning",
        description: "Create your own marble sculpture",
      },
      {
        title: "Airbnb Original",
        description: "Designed exclusively for Airbnb guests",
      },
    ],

    description:
      "Discover traditional marble carving techniques and create your own sculpture under expert guidance.",

    itinerary: [
      {
        image: img6,
        title: "Workshop introduction",
        description: "Learn about Florence's sculpting history.",
      },
      {
        image: img1,
        title: "Tool demonstration",
        description: "See how professionals shape marble.",
      },
      {
        image: img2,
        title: "Create your sculpture",
        description: "Work on your own piece.",
      },
      {
        image: img3,
        title: "Take home your work",
        description: "Leave with your finished sculpture.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Thursday, July 23",
        time: "2:00 PM – 5:00 PM",
        spots: 6,
        limited: true,
      },
    ],
  },

  {
    id: 6,
    image: img6,
    images: [img6, img1, img2, img3],

    title: "Learn Mahjong and sip tea",
    subtitle:
      "Discover traditional Mahjong while enjoying authentic Chinese tea culture.",

    city: "Beijing",
    category: "Culture",

    price: "From $60 / guest",
    pricePerGuest: 60,

    rating: 4.6,
    reviews: 26,

    original: true,
    liked: false,

    host: {
      name: "Mei Chen",
      role: "Tea Master",
      partnership: "Beijing Tea House",
    },

    venue: {
      name: "Traditional Tea House",
      city: "Beijing",
      region: "Beijing Municipality",
    },

    highlights: [
      {
        title: "What's included",
        description: "Tea tasting and Mahjong lesson",
      },
      {
        title: "Cultural immersion",
        description: "Experience traditional Chinese customs",
      },
      {
        title: "Airbnb Original",
        description: "Designed exclusively for Airbnb guests",
      },
    ],

    description:
      "Enjoy authentic tea while learning Mahjong in a relaxing and welcoming environment.",

    itinerary: [
      {
        image: img1,
        title: "Tea ceremony",
        description: "Experience traditional preparation techniques.",
      },
      {
        image: img2,
        title: "Learn the rules",
        description: "Understand Mahjong fundamentals.",
      },
      {
        image: img3,
        title: "Play together",
        description: "Practice your new skills with other guests.",
      },
      {
        image: img4,
        title: "Enjoy refreshments",
        description: "Finish with tea and snacks.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Monday, July 27",
        time: "3:00 PM – 5:00 PM",
        spots: 8,
        limited: false,
      },
    ],
  },

  {
    id: 7,
    image: img1,
    images: [img1, img3, img5, img6],

    title: "Vancouver walking tour",
    subtitle:
      "Discover hidden gems and iconic sights with a local guide.",

    city: "Vancouver",
    category: "Tour",

    price: "From $50 / guest",
    pricePerGuest: 50,

    rating: 4.5,
    reviews: 89,

    original: true,
    liked: false,

    host: {
      name: "Emma Wilson",
      role: "Local Guide",
      partnership: "Discover Vancouver",
    },

    venue: {
      name: "Downtown Vancouver",
      city: "Vancouver",
      region: "British Columbia",
    },

    highlights: [
      {
        title: "What's included",
        description: "Guided city tour",
      },
      {
        title: "Local insights",
        description: "Discover hidden gems and stories",
      },
      {
        title: "Small group",
        description: "Limited to 12 guests",
      },
    ],

    description:
      "Explore Vancouver's neighborhoods, waterfront and history with a passionate local guide.",

    itinerary: [
      {
        image: img3,
        title: "Meet downtown",
        description: "Introduction and city overview.",
      },
      {
        image: img5,
        title: "Explore the waterfront",
        description: "Visit iconic viewpoints.",
      },
      {
        image: img6,
        title: "Discover local spots",
        description: "Find places most tourists miss.",
      },
      {
        image: img2,
        title: "Finish with recommendations",
        description: "Receive personalized tips for your stay.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Tuesday, July 28",
        time: "9:00 AM – 12:00 PM",
        spots: 7,
        limited: true,
      },
    ],
  },

  {
    id: 8,
    image: img2,
    images: [img2, img4, img6, img1],

    title: "Magic & drinks in Osaka",
    subtitle:
      "Experience close-up magic performances while enjoying handcrafted drinks.",

    city: "Osaka",
    category: "Nightlife",

    price: "From $39 / guest",
    pricePerGuest: 39,

    rating: 3.8,
    reviews: 19,

    original: false,
    liked: false,

    host: {
      name: "Kenji Sato",
      role: "Magician",
      partnership: "Osaka Magic Club",
    },

    venue: {
      name: "Magic Lounge",
      city: "Osaka",
      region: "Kansai",
    },

    highlights: [
      {
        title: "What's included",
        description: "Magic performance and drinks",
      },
      {
        title: "Interactive show",
        description: "Participate in the tricks yourself",
      },
      {
        title: "Unique nightlife",
        description: "A memorable evening in Osaka",
      },
    ],

    description:
      "Spend an unforgettable evening watching close-up magic and enjoying handcrafted drinks in Osaka.",

    itinerary: [
      {
        image: img4,
        title: "Welcome drinks",
        description: "Get settled and meet your host.",
      },
      {
        image: img6,
        title: "Magic performance",
        description: "Watch impossible tricks unfold.",
      },
      {
        image: img1,
        title: "Interactive session",
        description: "Become part of the act.",
      },
      {
        image: img3,
        title: "Finish the night",
        description: "Enjoy conversation and photos.",
      },
    ],

    dates: [
      {
        id: 1,
        date: "Friday, July 31",
        time: "8:00 PM – 10:00 PM",
        spots: 12,
        limited: false,
      },
    ],
  },
];

export default cardData1;