import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MenuCard from "@/components/MenuCard";
import heroImage from "@/assets/hero-sushi.jpg";
import ramenImage from "@/assets/ramen.jpg";
import tempuraImage from "@/assets/tempura.jpg";

const Index = () => {
  const featuredDishes = [
    { name: "Chilli Ramen Bowl Veg", image: ramenImage, rating: 5.0, price: "$18" },
    { name: "Nasi Lemak", image:'https://www.yummytummyaarthi.com/wp-content/uploads/2023/03/3f0d98a9-c59f-4dac-8071-4087d82aa365-scaled.jpeg', rating: 5.0, price: "$22" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Hero Image */}
            <div className="order-2 lg:order-1 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-elegant)] bg-primary/5 p-6 lg:p-8">
                <div className="bg-primary/90 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={ramenImage}
                    alt="Premium Japanese Cuisine"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <p className="text-accent font-medium mb-3 text-lg">Welcome</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Chinese{" "}
                <span className="inline-block relative">
                  <span className="relative z-10">Restaurant</span>
                  <span className="absolute bottom-1 left-0 right-0 h-3 bg-accent/30 -rotate-1"></span>
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                Delve into the rich flavors of authentic Chinese cuisine, ready for you to savor and enjoy.
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <Link to="/menu">
                  <Button variant="hero" size="lg">
                    View Menu
                  </Button>
                </Link>
                <Link to="/booking">
                  <Button variant="outline" size="lg">
                    Book a Table
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-12 lg:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Featured Dishes
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our chef's special selections, crafted with the finest ingredients
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {featuredDishes.map((dish, index) => (
              <MenuCard key={index} {...dish} />
            ))}
            <div className="flex items-center justify-center bg-card rounded-2xl border-2 border-dashed border-border hover:border-primary transition-colors cursor-pointer shadow-[var(--shadow-card)]">
              <Link to="/menu" className="text-center p-8">
                <p className="text-lg font-semibold text-foreground mb-2">View Full Menu</p>
                <p className="text-sm text-muted-foreground">Explore all our dishes</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Reserve your table now and let us take you on a culinary journey through Japan
          </p>
          <Link to="/booking">
            <Button variant="hero" size="lg">
              Make a Reservation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
