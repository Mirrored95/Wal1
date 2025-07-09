import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import {
  Truck,
  Shield,
  DollarSign,
  Clock,
  CreditCard,
  Smartphone,
} from "lucide-react";

export function PerksSection() {
  const perks = [
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: "Free Shipping",
      description: "Free shipping on orders $35+ or with Walmart+",
      details: "No minimum with Walmart+ membership",
    },
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "Everyday Low Prices",
      description: "We won't be beaten on price",
      details: "Price match guarantee on identical items",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Easy Returns",
      description: "90-day return policy on most items",
      details: "Return in-store or by mail",
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Same-Day Delivery",
      description: "Get items delivered in as fast as 1 hour",
      details: "Available in select areas with Walmart+",
    },
    {
      icon: <CreditCard className="h-8 w-8 text-primary" />,
      title: "Walmart Credit Card",
      description: "Earn rewards on every purchase",
      details: "5% back at Walmart.com, 2% at gas stations",
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Mobile App",
      description: "Shop anywhere, save everywhere",
      details: "Exclusive app-only deals and features",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Shop with <span className="text-primary">Walmart</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the benefits of shopping with America's largest retailer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {perks.map((perk, index) => (
            <Card
              key={index}
              className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-shadow duration-200"
            >
              <CardContent className="p-0">
                <div className="mb-4">{perk.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{perk.title}</h3>
                <p className="text-gray-600 mb-2">{perk.description}</p>
                <p className="text-sm text-muted-foreground">{perk.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Learn More About Walmart+
          </Button>
        </div>
      </div>
    </section>
  );
}
