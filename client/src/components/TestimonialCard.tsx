import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export function TestimonialCard({ id, name, role, avatar, quote, rating }: TestimonialCardProps) {
  return (
    <Card className="p-6" data-testid={`card-testimonial-${id}`}>
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${i < rating ? 'fill-primary text-primary' : 'text-muted'}`}
          />
        ))}
      </div>
      <p className="text-base mb-6" data-testid={`text-quote-${id}`}>
        "{quote}"
      </p>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold" data-testid={`text-name-${id}`}>{name}</p>
          <p className="text-sm text-muted-foreground" data-testid={`text-role-${id}`}>{role}</p>
        </div>
      </div>
    </Card>
  );
}
