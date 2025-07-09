import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

interface Store {
  id: string;
  name: string;
  address: string;
  distance: string;
  hours: string;
  phone: string;
  services: string[];
}

const mockStores: Store[] = [
  {
    id: "1",
    name: "Walmart Supercenter",
    address: "123 Main Street, Anytown, ST 12345",
    distance: "2.1 miles",
    hours: "6:00 AM - 11:00 PM",
    phone: "(555) 123-4567",
    services: ["Pharmacy", "Grocery", "Auto Center", "Vision Center"],
  },
  {
    id: "2",
    name: "Walmart Neighborhood Market",
    address: "456 Oak Avenue, Nearby City, ST 12346",
    distance: "3.8 miles",
    hours: "6:00 AM - 10:00 PM",
    phone: "(555) 234-5678",
    services: ["Pharmacy", "Grocery"],
  },
  {
    id: "3",
    name: "Walmart Supercenter",
    address: "789 Pine Road, Another Town, ST 12347",
    distance: "5.2 miles",
    hours: "24 Hours",
    phone: "(555) 345-6789",
    services: ["Pharmacy", "Grocery", "Auto Center", "Garden Center"],
  },
];

export function StoreLocator() {
  const [zipCode, setZipCode] = useState("");
  const [stores, setStores] = useState<Store[]>([]);
  const [isSearched, setIsSearched] = useState(false);

  const handleSearch = () => {
    if (zipCode.trim()) {
      setStores(mockStores);
      setIsSearched(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find a <span className="text-primary">Walmart</span> Near You
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Locate nearby stores, check hours, and get directions
          </p>

          <div className="max-w-md mx-auto flex gap-2">
            <Input
              type="text"
              placeholder="Enter ZIP code or city"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              onKeyPress={handleKeyPress}
              className="h-12"
            />
            <Button
              onClick={handleSearch}
              className="h-12 px-6 bg-primary hover:bg-primary/90"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Find Stores
            </Button>
          </div>
        </div>

        {isSearched && stores.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-6 text-center">
              Stores near {zipCode}
            </h3>
            <div className="grid gap-6">
              {stores.map((store) => (
                <Card key={store.id} className="border shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xl font-semibold">{store.name}</h4>
                        <p className="text-gray-600 font-normal">
                          {store.address}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-primary font-semibold">
                          {store.distance}
                        </p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{store.hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{store.phone}</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold mb-1">
                            Services:
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {store.services.map((service) => (
                              <span
                                key={service}
                                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start"
                        >
                          <Navigation className="h-4 w-4 mr-2" />
                          Get Directions
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start"
                        >
                          <MapPin className="h-4 w-4 mr-2" />
                          Store Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {isSearched && stores.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600">
              No stores found near {zipCode}. Please try a different location.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
