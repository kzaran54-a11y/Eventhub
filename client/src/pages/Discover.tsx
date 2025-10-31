import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EventCard } from "@/components/EventCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Event } from "@shared/schema";
import { useState } from "react";
import { useLocation } from "wouter";

import musicImage from "@assets/generated_images/Music_event_category_image_aa99042c.png";
import businessImage from "@assets/generated_images/Business_conference_event_image_d065e846.png";
import foodImage from "@assets/generated_images/Food_festival_event_image_45af5a66.png";
import artsImage from "@assets/generated_images/Arts_exhibition_event_image_e1c9fd1c.png";
import sportsImage from "@assets/generated_images/Sports_event_image_86eebb0e.png";
import techImage from "@assets/generated_images/Tech_conference_event_image_52ae2f9c.png";

const categoryImages: Record<string, string> = {
  Music: musicImage,
  Business: businessImage,
  Food: foodImage,
  Arts: artsImage,
  Sports: sportsImage,
  Tech: techImage
};

const categories = ["Music", "Business", "Food", "Arts", "Sports", "Tech"];

function formatEventDate(startDate: Date, endDate?: Date | null): string {
  const start = new Date(startDate);
  const options: Intl.DateTimeFormatOptions = { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  };
  
  if (endDate) {
    const end = new Date(endDate);
    if (start.toDateString() === end.toDateString()) {
      return start.toLocaleDateString('en-US', options);
    } else {
      return `${start.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}-${end.toLocaleDateString('en-US', { day: 'numeric', year: 'numeric' })}`;
    }
  }
  
  return start.toLocaleDateString('en-US', options);
}

export default function Discover() {
  const [_, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Build query params for API call
  const queryParams = new URLSearchParams();
  if (searchTerm) queryParams.set("search", searchTerm);
  if (selectedCategory) queryParams.set("category", selectedCategory);

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events", queryParams.toString()],
    queryFn: async () => {
      const url = queryParams.toString() 
        ? `/api/events?${queryParams.toString()}`
        : "/api/events";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch events");
      return res.json();
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleCategoryClick = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(category);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory(null);
  };

  const hasFilters = searchTerm || selectedCategory;

  return (
    <div className="min-h-screen">
      <Header />

      <div className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4" data-testid="text-page-title">
            Discover Events
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Find your next amazing experience
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search events by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 text-base"
                data-testid="input-search"
              />
            </div>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Filter by Category</h2>
            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                data-testid="button-clear-filters"
              >
                <X className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 text-sm hover-elevate"
                onClick={() => handleCategoryClick(category)}
                data-testid={`badge-category-${category.toLowerCase()}`}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-muted-foreground" data-testid="text-results-count">
            {isLoading ? "Loading..." : `${events.length} events found`}
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold mb-2">No events found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filters
            </p>
            <Button onClick={handleClearFilters} data-testid="button-clear-all">
              Clear All Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {events.map((event) => (
              <EventCard
                key={event.id}
                id={event.id}
                title={event.title}
                image={categoryImages[event.category] || musicImage}
                date={formatEventDate(event.startDate, event.endDate)}
                venue={event.venue}
                price="View Tickets"
                category={event.category}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
