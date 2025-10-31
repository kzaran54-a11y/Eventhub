import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/Festival_concert_hero_image_97344b87.png";

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative h-screen max-h-[800px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative container mx-auto px-6 h-full flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
          Discover Amazing Events
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl" data-testid="text-hero-subtitle">
          Find concerts, conferences, workshops, and experiences that inspire you
        </p>
        
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md rounded-lg p-2 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70" />
            <Input
              type="search"
              placeholder="Search for events..."
              className="pl-12 bg-white/20 border-white/30 text-white placeholder:text-white/60 h-14 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-hero-search"
            />
          </div>
          <Button 
            size="lg" 
            className="h-14 px-8 bg-primary hover:bg-primary/90"
            data-testid="button-hero-search"
          >
            Search
          </Button>
        </div>
      </div>
    </section>
  );
}
