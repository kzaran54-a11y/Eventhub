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

import musicImage from "@assets/generated_images/Music_event_category_image_aa99042c.png";
import businessImage from "@assets/generated_images/Business_conference_event_image_d065e846.png";
import foodImage from "@assets/generated_images/Food_festival_event_image_45af5a66.png";
import artsImage from "@assets/generated_images/Arts_exhibition_event_image_e1c9fd1c.png";
import sportsImage from "@assets/generated_images/Sports_event_image_86eebb0e.png";
import techImage from "@assets/generated_images/Tech_conference_event_image_52ae2f9c.png";
import avatarWoman from "@assets/generated_images/Testimonial_avatar_woman_6fb25ac7.png";
import avatarMan from "@assets/generated_images/Testimonial_avatar_man_99c3ade1.png";

const featuredEvents = [
  {
    id: "1",
    title: "Electric Dreams Music Festival",
    image: musicImage,
    date: "August 20-22, 2025",
    venue: "Riverside Festival Grounds",
    attendees: "15,000+",
    category: "Music",
    isLarge: true
  },
  {
    id: "2",
    title: "Tech Innovation Summit 2025",
    image: techImage,
    date: "September 10, 2025",
    venue: "Convention Center",
    attendees: "2,500+",
    category: "Tech"
  },
  {
    id: "3",
    title: "Global Food & Wine Expo",
    image: foodImage,
    date: "October 5-6, 2025",
    venue: "Downtown Market Square",
    attendees: "8,000+",
    category: "Food"
  }
];

const upcomingEvents = [
  {
    id: "4",
    title: "Summer Jazz Night",
    image: musicImage,
    date: "July 15, 2025 • 7:00 PM",
    venue: "Blue Note Jazz Club",
    price: "$35 - $75",
    category: "Music"
  },
  {
    id: "5",
    title: "Startup Pitch Competition",
    image: businessImage,
    date: "August 3, 2025 • 2:00 PM",
    venue: "Tech Hub Auditorium",
    price: "Free",
    category: "Business"
  },
  {
    id: "6",
    title: "Contemporary Art Exhibition",
    image: artsImage,
    date: "August 12-30, 2025",
    venue: "City Art Gallery",
    price: "$12 - $20",
    category: "Arts"
  },
  {
    id: "7",
    title: "Basketball Championship Finals",
    image: sportsImage,
    date: "September 1, 2025 • 6:00 PM",
    venue: "Metropolitan Arena",
    price: "$45 - $200",
    category: "Sports"
  }
];

const categories = [
  { id: "music", title: "Music", image: musicImage, eventCount: "1,234" },
  { id: "business", title: "Business", image: businessImage, eventCount: "856" },
  { id: "food", title: "Food & Drink", image: foodImage, eventCount: "642" },
  { id: "arts", title: "Arts", image: artsImage, eventCount: "489" },
  { id: "sports", title: "Sports", image: sportsImage, eventCount: "721" },
  { id: "tech", title: "Tech", image: techImage, eventCount: "534" }
];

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
  return (
    <div className="min-h-screen">
      <Header />
      
      <HeroSection />
      
      <CategoryPills />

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
              <EventCard key={event.id} {...event} />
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
