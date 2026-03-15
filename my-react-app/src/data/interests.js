export const INTERESTS = [
  // Technology
  { id: "ai", label: "Artificial Intelligence", icon: "🤖", category: "Technology" },
  { id: "web-dev", label: "Web Development", icon: "💻", category: "Technology" },
  { id: "cybersecurity", label: "Cybersecurity", icon: "🔐", category: "Technology" },
  { id: "blockchain", label: "Blockchain", icon: "⛓️", category: "Technology" },
  { id: "iot", label: "Internet of Things", icon: "📡", category: "Technology" },

  // Arts & Culture
  { id: "photography", label: "Photography", icon: "📷", category: "Arts & Culture" },
  { id: "music", label: "Music", icon: "🎵", category: "Arts & Culture" },
  { id: "painting", label: "Painting", icon: "🎨", category: "Arts & Culture" },
  { id: "film", label: "Film & Cinema", icon: "🎬", category: "Arts & Culture" },
  { id: "writing", label: "Creative Writing", icon: "✍️", category: "Arts & Culture" },

  // Science
  { id: "astronomy", label: "Astronomy", icon: "🔭", category: "Science" },
  { id: "biology", label: "Biology", icon: "🧬", category: "Science" },
  { id: "chemistry", label: "Chemistry", icon: "⚗️", category: "Science" },
  { id: "physics", label: "Physics", icon: "⚛️", category: "Science" },
  { id: "climate", label: "Climate Science", icon: "🌍", category: "Science" },

  // Sports & Fitness
  { id: "running", label: "Running", icon: "🏃", category: "Sports & Fitness" },
  { id: "swimming", label: "Swimming", icon: "🏊", category: "Sports & Fitness" },
  { id: "yoga", label: "Yoga", icon: "🧘", category: "Sports & Fitness" },
  { id: "cycling", label: "Cycling", icon: "🚴", category: "Sports & Fitness" },
  { id: "hiking", label: "Hiking", icon: "🥾", category: "Sports & Fitness" },

  // Food & Lifestyle
  { id: "cooking", label: "Cooking", icon: "👨‍🍳", category: "Food & Lifestyle" },
  { id: "travel", label: "Travel", icon: "✈️", category: "Food & Lifestyle" },
  { id: "gardening", label: "Gardening", icon: "🌿", category: "Food & Lifestyle" },
  { id: "mindfulness", label: "Mindfulness", icon: "🕯️", category: "Food & Lifestyle" },
  { id: "fashion", label: "Fashion", icon: "👗", category: "Food & Lifestyle" },

  // Business & Finance
  { id: "investing", label: "Investing", icon: "📈", category: "Business & Finance" },
  { id: "entrepreneurship", label: "Entrepreneurship", icon: "🚀", category: "Business & Finance" },
  { id: "marketing", label: "Marketing", icon: "📣", category: "Business & Finance" },
  { id: "leadership", label: "Leadership", icon: "🏆", category: "Business & Finance" },
  { id: "economics", label: "Economics", icon: "💹", category: "Business & Finance" },

  // Gaming & Entertainment
  { id: "gaming", label: "Gaming", icon: "🎮", category: "Gaming & Entertainment" },
  { id: "board-games", label: "Board Games", icon: "♟️", category: "Gaming & Entertainment" },
  { id: "anime", label: "Anime & Manga", icon: "⛩️", category: "Gaming & Entertainment" },
  { id: "podcasts", label: "Podcasts", icon: "🎙️", category: "Gaming & Entertainment" },
  { id: "reading", label: "Reading", icon: "📚", category: "Gaming & Entertainment" },
];

export const CATEGORIES = [...new Set(INTERESTS.map((i) => i.category))];
export const MAX_SELECTIONS = 10;
export const MAX_INTERESTS = 10;