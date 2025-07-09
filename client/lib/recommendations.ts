interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
}

export const productDatabase: Record<string, Product[]> = {
  baby: [
    {
      id: "1",
      name: "Pampers Baby Dry Overnight Diapers, Size 3, 144 Count",
      price: 39.97,
      originalPrice: 49.97,
      rating: 4.6,
      reviewCount: 1234,
      image:
        "https://images.pexels.com/photos/12939229/pexels-photo-12939229.jpeg",
      badge: "Best Seller",
    },
    {
      id: "2",
      name: "Dr. Brown's Natural Flow Anti-Colic Baby Bottles, 8oz, 4-Pack",
      price: 19.99,
      originalPrice: 24.99,
      rating: 4.4,
      reviewCount: 876,
      image:
        "https://images.pexels.com/photos/20387764/pexels-photo-20387764.jpeg",
    },
    {
      id: "3",
      name: "Enfamil NeuroPro Baby Formula Powder, 28.3 oz Can",
      price: 34.98,
      rating: 4.5,
      reviewCount: 543,
      image:
        "https://images.pexels.com/photos/21268301/pexels-photo-21268301.jpeg",
    },
    {
      id: "4",
      name: "Carter's Baby 5-Pack Short-Sleeve Bodysuits",
      price: 14.99,
      originalPrice: 19.99,
      rating: 4.7,
      reviewCount: 2341,
      image:
        "https://images.pexels.com/photos/11517555/pexels-photo-11517555.jpeg",
    },
    {
      id: "5",
      name: "Baby Trend Expedition Jogger Stroller, Millennium",
      price: 129.99,
      originalPrice: 159.99,
      rating: 4.3,
      reviewCount: 432,
      image:
        "https://images.pexels.com/photos/5224344/pexels-photo-5224344.jpeg",
      badge: "Free Shipping",
    },
    {
      id: "6",
      name: "Fisher-Price Rock 'n Play Portable Bassinet",
      price: 89.99,
      rating: 4.8,
      reviewCount: 1876,
      image:
        "https://images.pexels.com/photos/9951401/pexels-photo-9951401.jpeg",
    },
  ],
  college: [
    {
      id: "7",
      name: "HP 14-inch Laptop, Intel Celeron N4020, 4 GB RAM, 64 GB Storage",
      price: 179.0,
      originalPrice: 229.0,
      rating: 4.2,
      reviewCount: 890,
      image:
        "https://images.pexels.com/photos/12939229/pexels-photo-12939229.jpeg",
      badge: "Student Deal",
    },
    {
      id: "8",
      name: "Mainstays 5-Shelf Bookcase, Espresso Finish",
      price: 39.88,
      rating: 4.1,
      reviewCount: 1567,
      image:
        "https://images.pexels.com/photos/20387764/pexels-photo-20387764.jpeg",
    },
    {
      id: "9",
      name: "Twin XL Mattress Topper, Memory Foam",
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.3,
      reviewCount: 723,
      image:
        "https://images.pexels.com/photos/11517555/pexels-photo-11517555.jpeg",
    },
  ],
  kitchen: [
    {
      id: "10",
      name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker, 6 Quart",
      price: 79.95,
      originalPrice: 99.95,
      rating: 4.7,
      reviewCount: 3456,
      image:
        "https://images.pexels.com/photos/21268301/pexels-photo-21268301.jpeg",
      badge: "Rollback",
    },
    {
      id: "11",
      name: "Ninja Foodi Personal Blender with 18 oz Cup",
      price: 39.99,
      rating: 4.5,
      reviewCount: 1234,
      image:
        "https://images.pexels.com/photos/5224344/pexels-photo-5224344.jpeg",
    },
  ],
  home: [
    {
      id: "12",
      name: "Better Homes & Gardens 8-Cube Storage Organizer",
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.4,
      reviewCount: 2341,
      image:
        "https://images.pexels.com/photos/9951401/pexels-photo-9951401.jpeg",
      badge: "Best Seller",
    },
    {
      id: "13",
      name: "Mainstays 54'' Floor Lamp with Reading Light",
      price: 24.88,
      rating: 4.2,
      reviewCount: 876,
      image:
        "https://images.pexels.com/photos/12939229/pexels-photo-12939229.jpeg",
    },
  ],
  electronics: [
    {
      id: "14",
      name: "onn. 32'' Class HD Roku Smart TV",
      price: 98.0,
      originalPrice: 128.0,
      rating: 4.3,
      reviewCount: 1567,
      image:
        "https://images.pexels.com/photos/20387764/pexels-photo-20387764.jpeg",
      badge: "Special Buy",
    },
    {
      id: "15",
      name: "Apple AirPods (3rd Generation)",
      price: 169.99,
      originalPrice: 179.99,
      rating: 4.8,
      reviewCount: 4321,
      image:
        "https://images.pexels.com/photos/21268301/pexels-photo-21268301.jpeg",
    },
  ],
  fitness: [
    {
      id: "16",
      name: "Everyday Essentials Steel Frame Pool Set, 15-Foot",
      price: 199.99,
      originalPrice: 249.99,
      rating: 4.1,
      reviewCount: 543,
      image:
        "https://images.pexels.com/photos/5224344/pexels-photo-5224344.jpeg",
    },
    {
      id: "17",
      name: "Gold's Gym Adjustable Dumbbells, 40 lbs",
      price: 79.99,
      rating: 4.6,
      reviewCount: 987,
      image:
        "https://images.pexels.com/photos/11517555/pexels-photo-11517555.jpeg",
      badge: "Clearance",
    },
  ],
};

const searchKeywords: Record<string, string[]> = {
  baby: [
    "baby",
    "newborn",
    "infant",
    "kid",
    "toddler",
    "diaper",
    "formula",
    "bottle",
    "stroller",
    "crib",
    "born",
    "pregnancy",
    "expecting",
  ],
  college: [
    "college",
    "university",
    "student",
    "dorm",
    "campus",
    "school",
    "study",
    "laptop",
    "textbook",
    "studying",
  ],
  kitchen: [
    "kitchen",
    "cooking",
    "food",
    "recipe",
    "appliance",
    "pot",
    "pan",
    "microwave",
    "blender",
    "instant pot",
  ],
  home: [
    "home",
    "house",
    "apartment",
    "decor",
    "furniture",
    "organizing",
    "storage",
    "living room",
    "bedroom",
    "lamp",
    "decoration",
  ],
  electronics: [
    "electronics",
    "tv",
    "television",
    "phone",
    "tablet",
    "computer",
    "tech",
    "gadget",
    "airpods",
    "headphones",
  ],
  fitness: [
    "fitness",
    "workout",
    "exercise",
    "gym",
    "health",
    "sports",
    "dumbbells",
    "pool",
    "swimming",
    "outdoor",
  ],
};

export function getRecommendations(query: string): {
  products: Product[];
  category: string;
} {
  const lowerQuery = query.toLowerCase();

  // Find the best matching category
  for (const [category, keywords] of Object.entries(searchKeywords)) {
    for (const keyword of keywords) {
      if (lowerQuery.includes(keyword)) {
        return {
          products: productDatabase[category] || [],
          category: category.charAt(0).toUpperCase() + category.slice(1),
        };
      }
    }
  }

  // Default to mixed popular products if no specific match
  const defaultProducts = [
    ...productDatabase.electronics.slice(0, 2),
    ...productDatabase.home.slice(0, 2),
  ];
  return {
    products: defaultProducts,
    category: "Popular Items",
  };
}

export function getSampleQueries(): string[] {
  return [
    "I have a new baby",
    "Starting college next month",
    "Need kitchen essentials",
    "Decorating my living room",
    "Setting up home gym",
    "Looking for electronics deals",
  ];
}
