import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CategoryPills } from "@/components/CategoryPills";
import { EventCard } from "@/components/EventCard";
import { FeaturedEventCard } from "@/components/FeaturedEventCard";
import { CategoryCard } from "@/components/CategoryCard";
import { HowItWorks } from "@/components/HowItWorks";
import { ForOrganizers } from "@/components/ForOrganizers";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Footer } from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import type { Event, TicketType } from "@shared/schema";

import musicImage from "@assets/generated_images/Music_event_category_image_aa99042c.png";
import businessImage from "@assets/generated_images/Business_conference_event_image_d065e846.png";
import foodImage from "@assets/generated_images/Food_festival_event_image_45af5a66.png";
import artsImage from "@assets/generated_images/Arts_exhibition_event_image_e1c9fd1c.png";
import sportsImage from "@assets/generated_images/Sports_event_image_86eebb0e.png";
import techImage from "@assets/generated_images/Tech_conference_event_image_52ae2f9c.png";
import avatarWoman from "@assets/generated_images/Testimonial_avatar_woman_6fb25ac7.png";
import avatarMan from "@assets/generated_images/Testimonial_avatar_man_99c3ade1.png";

const categoryImages: Record<string, string> = {
  Music: musicImage,
  Business: businessImage,
  Food: foodImage,
  Arts: artsImage,
  Sports: sportsImage,
  Tech: techImage
};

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

function formatEventPrice(tickets: TicketType[]): string {
  if (!tickets || tickets.length === 0) return "Free";
  
  const prices = tickets.map(t => parseFloat(t.price));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  
  if (min === 0) return "Free";
  if (min === max) return `$${min.toFixed(0)}`;
  return `$${min.toFixed(0)} - $${max.toFixed(0)}`;
}

const testimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Event Enthusiast",
    avatar: avatarWoman,
    quote: "EventHub made finding and attending events so easy! The interface is beautiful and I love how I can discover events I never knew existed.",
    rating: 5
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Event Organizer",
    avatar: avatarMan,
    quote: "As an event organizer, EventHub has transformed how I manage my events. The analytics and ticketing features are outstanding.",
    rating: 5
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Music Lover",
    avatar: avatarWoman,
    quote: "I've attended over 20 concerts I found through EventHub. The booking process is seamless and I always get my tickets instantly.",
    rating: 5
  }
];

export default function Home() {
  const { data: allEvents = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  // Group events by category for categories section
  const eventsByCategory = allEvents.reduce((acc, event) => {
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categories = Object.entries(categoryImages).map(([category, image]) => ({
    id: category.toLowerCase(),
    title: category,
    image,
    eventCount: (eventsByCategory[category] || 0).toString()
  }));

  // Take first 3 events for featured (sorted by attendee count)
  const featuredEvents = [...allEvents]
    .sort((a, b) => b.attendeeCount - a.attendeeCount)
    .slice(0, 3)
    .map((event, idx) => ({
      id: event.id,
      title: event.title,
      image: categoryImages[event.category] || musicImage,
      date: formatEventDate(event.startDate, event.endDate),
      venue: event.venue,
      attendees: `${event.attendeeCount || 0}+`,
      category: event.category,
      isLarge: idx === 0
    }));

  // Get remaining events for upcoming section
  const upcomingEventIds = new Set(featuredEvents.map(e => e.id));
  const upcomingEvents = allEvents
    .filter(e => !upcomingEventIds.has(e.id))
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      <Header />
      
      <HeroSection />
      
      <CategoryPills />

      {isLoading ? (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">Loading events...</p>
        </div>
      ) : (
        <>
          <section className="py-16">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-bold mb-8" data-testid="text-featured-title">
                Featured Events
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {featuredEvents.map((event) => (
                  <FeaturedEventCard key={event.id} {...event} />
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-card">
            <div className="container mx-auto px-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-bold" data-testid="text-upcoming-title">
                  Upcoming Events
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {upcomingEvents.map((event) => (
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
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-bold mb-8" data-testid="text-categories-title">
                Browse by Category
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {categories.map((category) => (
                  <CategoryCard key={category.id} {...category} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <HowItWorks />

      <ForOrganizers />

      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" data-testid="text-testimonials-title">
              What Our Users Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of happy event-goers and organizers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
