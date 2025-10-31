import { storage } from "./storage";

export async function seedData() {
  // Only seed if no events exist
  const existingEvents = await storage.getAllEvents();
  if (existingEvents.length > 0) {
    return;
  }

  // Create sample events
  const musicEvent1 = await storage.createEvent({
    title: "Summer Jazz Festival 2025",
    description: "Experience the smooth sounds of jazz under the summer sky. Featuring world-renowned artists and emerging talent, this festival celebrates the rich history and vibrant future of jazz music.",
    category: "Music",
    imageUrl: "/generated_images/Music_event_category_image_aa99042c.png",
    venue: "Riverside Park Amphitheater",
    address: "123 Riverside Dr, New York, NY 10025",
    startDate: new Date("2025-07-15T19:00:00"),
    endDate: new Date("2025-07-15T23:00:00"),
    organizerId: "org-1",
    organizerName: "Jazz Productions Inc",
    status: "published"
  });

  await storage.createTicketType({
    eventId: musicEvent1.id,
    name: "General Admission",
    description: "Standing room access to the main stage area",
    price: "45.00",
    quantity: 500
  });

  await storage.createTicketType({
    eventId: musicEvent1.id,
    name: "VIP Seating",
    description: "Reserved seating with premium view and exclusive lounge access",
    price: "120.00",
    quantity: 100
  });

  const techEvent = await storage.createEvent({
    title: "Tech Innovation Summit 2025",
    description: "Join industry leaders, innovators, and tech enthusiasts for a day of inspiring talks, workshops, and networking. Discover the latest trends in AI, blockchain, and sustainable technology.",
    category: "Tech",
    imageUrl: "/generated_images/Tech_conference_event_image_52ae2f9c.png",
    venue: "Metropolitan Convention Center",
    address: "456 Tech Plaza, San Francisco, CA 94102",
    startDate: new Date("2025-09-10T09:00:00"),
    endDate: new Date("2025-09-10T18:00:00"),
    organizerId: "org-2",
    organizerName: "TechForward Events",
    status: "published"
  });

  await storage.createTicketType({
    eventId: techEvent.id,
    name: "Conference Pass",
    description: "Full day access to all talks and workshops",
    price: "299.00",
    quantity: 500
  });

  await storage.createTicketType({
    eventId: techEvent.id,
    name: "Student Pass",
    description: "Discounted full-day access for students with valid ID",
    price: "99.00",
    quantity: 100
  });

  const foodEvent = await storage.createEvent({
    title: "Global Food & Wine Festival",
    description: "Embark on a culinary journey around the world! Sample cuisines from 20+ countries, meet celebrity chefs, and enjoy live cooking demonstrations. Wine tastings included.",
    category: "Food",
    imageUrl: "/generated_images/Food_festival_event_image_45af5a66.png",
    venue: "Downtown Market Square",
    address: "789 Market St, Portland, OR 97205",
    startDate: new Date("2025-10-05T12:00:00"),
    endDate: new Date("2025-10-06T22:00:00"),
    organizerId: "org-3",
    organizerName: "Culinary Adventures LLC",
    status: "published"
  });

  await storage.createTicketType({
    eventId: foodEvent.id,
    name: "Weekend Pass",
    description: "Two-day access to all food vendors and demonstrations",
    price: "85.00",
    quantity: 1000
  });

  await storage.createTicketType({
    eventId: foodEvent.id,
    name: "Saturday Only",
    description: "One-day access for Saturday",
    price: "50.00",
    quantity: 500
  });

  const artsEvent = await storage.createEvent({
    title: "Contemporary Art Exhibition: New Horizons",
    description: "Explore groundbreaking works from emerging contemporary artists. This curated exhibition showcases diverse perspectives on modern life through painting, sculpture, and digital media.",
    category: "Arts",
    imageUrl: "/generated_images/Arts_exhibition_event_image_e1c9fd1c.png",
    venue: "City Art Gallery",
    address: "321 Gallery Ave, Chicago, IL 60601",
    startDate: new Date("2025-08-12T10:00:00"),
    endDate: new Date("2025-08-30T18:00:00"),
    organizerId: "org-4",
    organizerName: "Modern Arts Foundation",
    status: "published"
  });

  await storage.createTicketType({
    eventId: artsEvent.id,
    name: "General Entry",
    description: "Access to the full exhibition",
    price: "18.00",
    quantity: 200
  });

  await storage.createTicketType({
    eventId: artsEvent.id,
    name: "Guided Tour",
    description: "Entry with expert-led tour",
    price: "35.00",
    quantity: 50
  });

  const sportsEvent = await storage.createEvent({
    title: "Championship Basketball Finals",
    description: "Witness history in the making as the top two teams battle for the championship title. High-energy atmosphere guaranteed!",
    category: "Sports",
    imageUrl: "/generated_images/Sports_event_image_86eebb0e.png",
    venue: "National Sports Arena",
    address: "555 Arena Blvd, Los Angeles, CA 90012",
    startDate: new Date("2025-09-01T19:30:00"),
    endDate: new Date("2025-09-01T22:30:00"),
    organizerId: "org-5",
    organizerName: "Pro Sports League",
    status: "published"
  });

  await storage.createTicketType({
    eventId: sportsEvent.id,
    name: "Upper Deck",
    description: "Seats in the upper level",
    price: "65.00",
    quantity: 2000
  });

  await storage.createTicketType({
    eventId: sportsEvent.id,
    name: "Courtside",
    description: "Premium courtside seats",
    price: "450.00",
    quantity: 50
  });

  const businessEvent = await storage.createEvent({
    title: "Leadership & Strategy Conference",
    description: "Transform your leadership approach with insights from Fortune 500 executives and bestselling authors. Network with peers and gain actionable strategies for business growth.",
    category: "Business",
    imageUrl: "/generated_images/Business_conference_event_image_d065e846.png",
    venue: "Grand Hotel Conference Center",
    address: "888 Business Pkwy, Boston, MA 02108",
    startDate: new Date("2025-08-03T08:00:00"),
    endDate: new Date("2025-08-03T17:00:00"),
    organizerId: "org-6",
    organizerName: "Executive Leadership Group",
    status: "published"
  });

  await storage.createTicketType({
    eventId: businessEvent.id,
    name: "Standard Registration",
    description: "Full-day conference access",
    price: "399.00",
    quantity: 300
  });

  await storage.createTicketType({
    eventId: businessEvent.id,
    name: "Executive Package",
    description: "Conference access plus exclusive networking dinner",
    price: "699.00",
    quantity: 50
  });

  console.log("✅ Seed data created successfully");
}
