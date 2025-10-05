import { Star, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface MenuCardProps {
  name: string;
  image: string;
  rating: number;
  price: string;
}

const MenuCard = ({ name, image, rating, price }: MenuCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 p-2 bg-card/90 backdrop-blur-sm rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? "fill-primary text-primary" : "text-muted-foreground"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">{name}</h3>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-medium text-foreground">{rating.toFixed(1)}</span>
          </div>
          <span className="text-lg font-bold text-primary">{price}</span>
        </div>

        <Button variant="hero" className="w-full" size="sm">
          Order Now
        </Button>
      </div>
    </div>
  );
};

export default MenuCard;
