import { useState } from "react";
import { SearchBox } from "../components/SearchBox";
import { RecommendationGrid } from "../components/RecommendationGrid";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ShoppingCart, Truck, Shield, DollarSign } from "lucide-react";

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

const mockRecommendations: Record<string, Product[]> = {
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
  diapers: [
    {
      id: "7",
      name: "Huggies Little Snugglers Baby Diapers, Size 2, 184 Count",
      price: 44.99,
      originalPrice: 54.99,
      rating: 4.7,
      reviewCount: 1654,
      image:
        "https://images.pexels.com/photos/12939229/pexels-photo-12939229.jpeg",
      badge: "Best Value",
    },
    {
      id: "8",
      name: "Honest Company Baby Diapers, Size 1, 160 Count",
      price: 39.99,
      rating: 4.5,
      reviewCount: 987,
      image:
        "https://images.pexels.com/photos/12939229/pexels-photo-12939229.jpeg",
    },
  ],
};

const categories = [
  "Baby Care",
  "Electronics",
  "Home & Garden",
  "Clothing",
  "Grocery",
  "Health & Wellness",
  "Sports & Outdoors",
  "Automotive",
];

export default function Index() {
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const lowerQuery = query.toLowerCase();

    // Simple recommendation logic
    if (
      lowerQuery.includes("baby") ||
      lowerQuery.includes("newborn") ||
      lowerQuery.includes("infant") ||
      lowerQuery.includes("kid")
    ) {
      setSearchResults(mockRecommendations.baby);
    } else if (lowerQuery.includes("diaper")) {
      setSearchResults(mockRecommendations.diapers);
    } else {
      // Default to baby products for demo
      setSearchResults(mockRecommendations.baby.slice(0, 4));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">Walmart</h1>
              <span className="text-sm bg-yellow-500 text-yellow-900 px-2 py-1 rounded-full font-semibold">
                Recommendations
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                Sign In
              </Button>
              <Button variant="secondary" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-yellow-900 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Smart Recommendations for
            <span className="text-primary"> Every Need</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Tell us what you're looking for and we'll recommend the perfect
            products for your situation. New baby? Starting college? We've got
            you covered.
          </p>
          <SearchBox
            onSearch={handleSearch}
            placeholder="What do you need? (e.g., 'I have a new baby')"
          />
        </div>

        {/* Value Props */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="text-center p-4 border-0 shadow-sm">
            <CardContent className="p-0">
              <Truck className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-semibold">Free Shipping</p>
              <p className="text-xs text-muted-foreground">On orders $35+</p>
            </CardContent>
          </Card>
          <Card className="text-center p-4 border-0 shadow-sm">
            <CardContent className="p-0">
              <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-semibold">Best Prices</p>
              <p className="text-xs text-muted-foreground">
                Everyday low prices
              </p>
            </CardContent>
          </Card>
          <Card className="text-center p-4 border-0 shadow-sm">
            <CardContent className="p-0">
              <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-semibold">Easy Returns</p>
              <p className="text-xs text-muted-foreground">90-day returns</p>
            </CardContent>
          </Card>
          <Card className="text-center p-4 border-0 shadow-sm">
            <CardContent className="p-0">
              <ShoppingCart className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-semibold">Smart AI</p>
              <p className="text-xs text-muted-foreground">
                Personalized picks
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-12">
            <RecommendationGrid
              products={searchResults}
              title={`Recommended for: "${searchQuery}"`}
            />
          </div>
        )}

        {/* Categories */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-6">
            Shop by Category
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-16 text-center border-primary/20 hover:border-primary hover:bg-primary/5"
                onClick={() => handleSearch(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Default Recommendations */}
        {searchResults.length === 0 && (
          <div>
            <RecommendationGrid
              products={mockRecommendations.baby.slice(0, 4)}
              title="Popular Baby & Kids Items"
            />
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">Walmart</h4>
              <p className="text-sm text-gray-400">
                Smart recommendations powered by AI to help you find exactly
                what you need.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Returns</li>
                <li>Order Status</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Our Company</li>
                <li>Careers</li>
                <li>Sustainability</li>
                <li>Investors</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Store Finder</li>
                <li>Mobile App</li>
                <li>Gift Cards</li>
                <li>Registry</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Walmart Recommendations. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
