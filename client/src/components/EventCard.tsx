import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "wouter";

interface EventCardProps {
  id: string;
  title: string;
  image: string;
  date: string;
  venue: string;
  price: string;
  category: string;
}

export function EventCard({ id, title, image, date, venue, price, category }: EventCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Link href={`/events/${id}`}>
      <Card className="overflow-hidden hover-elevate transition-all cursor-pointer" data-testid={`card-event-${id}`}>
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity" />
        <Badge className="absolute top-3 left-3 backdrop-blur-sm bg-background/80" data-testid={`badge-category-${id}`}>
          {category}
        </Badge>
        <Badge className="absolute bottom-3 right-3 backdrop-blur-sm bg-primary/90" data-testid={`badge-price-${id}`}>
          {price}
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 backdrop-blur-sm bg-background/80 hover:bg-background"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          data-testid={`button-favorite-${id}`}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-primary text-primary' : ''}`} />
        </Button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-xl mb-2 line-clamp-2" data-testid={`text-title-${id}`}>
          {title}
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Calendar className="h-4 w-4" />
          <span data-testid={`text-date-${id}`}>{date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="line-clamp-1" data-testid={`text-venue-${id}`}>{venue}</span>
        </div>
      </div>
    </Card>
    </Link>
  );
}
