import { Card } from "@/components/ui/card";
import { Link } from "wouter";

interface CategoryCardProps {
  id: string;
  title: string;
  image: string;
  eventCount: string;
}

export function CategoryCard({ id, title, image, eventCount }: CategoryCardProps) {
  return (
    <Link href={`/discover?category=${encodeURIComponent(title)}`}>
      <Card 
        className="overflow-hidden hover-elevate transition-all cursor-pointer" 
        data-testid={`card-category-${id}`}
      >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-bold text-2xl mb-1" data-testid={`text-title-${id}`}>
            {title}
          </h3>
          <p className="text-sm text-white/80" data-testid={`text-count-${id}`}>
            {eventCount} events
          </p>
        </div>
      </div>
    </Card>
    </Link>
  );
}
