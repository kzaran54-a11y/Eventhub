import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "wouter";

interface FeaturedEventCardProps {
  id: string;
  title: string;
  image: string;
  date: string;
  venue: string;
  attendees: string;
  category: string;
  isLarge?: boolean;
}

export function FeaturedEventCard({ 
  id, 
  title, 
  image, 
  date, 
  venue, 
  attendees, 
  category,
  isLarge = false 
}: FeaturedEventCardProps) {
  return (
    <Link href={`/events/${id}`}>
      <Card 
        className={`overflow-hidden hover-elevate transition-all cursor-pointer ${isLarge ? 'row-span-2' : ''}`}
        data-testid={`card-featured-${id}`}
      >
      <div className={`relative overflow-hidden ${isLarge ? 'aspect-[2/1]' : 'aspect-video'}`}>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <Badge className="absolute top-4 left-4 backdrop-blur-sm bg-background/80" data-testid={`badge-category-${id}`}>
          {category}
        </Badge>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className={`font-bold mb-3 ${isLarge ? 'text-3xl' : 'text-2xl'}`} data-testid={`text-title-${id}`}>
            {title}
          </h3>
          <div className="flex flex-col gap-2 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4" />
              <span data-testid={`text-date-${id}`}>{date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4" />
              <span data-testid={`text-venue-${id}`}>{venue}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4" />
              <span data-testid={`text-attendees-${id}`}>{attendees} attending</span>
            </div>
          </div>
          <Button variant="outline" className="backdrop-blur-sm bg-white/10 border-white/30 text-white hover:bg-white/20" data-testid={`button-details-${id}`}>
            View Details
          </Button>
        </div>
      </div>
    </Card>
    </Link>
  );
}
