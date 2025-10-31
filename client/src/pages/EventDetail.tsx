import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, MapPin, Users, Clock, Ticket } from "lucide-react";
import type { Event, TicketType, Booking } from "@shared/schema";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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

export default function EventDetail() {
  const { id } = useParams();
  const { toast } = useToast();
  const [selectedTickets, setSelectedTickets] = useState<Record<string, number>>({});
  const [attendeeName, setAttendeeName] = useState("");
  const [attendeeEmail, setAttendeeEmail] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);

  const { data: event, isLoading: eventLoading } = useQuery<Event>({
    queryKey: ["/api/events", id],
  });

  const { data: tickets = [], isLoading: ticketsLoading } = useQuery<TicketType[]>({
    queryKey: ["/api/events", id, "tickets"],
    enabled: !!id,
  });

  const bookingMutation = useMutation({
    mutationFn: async () => {
      const bookingPromises = Object.entries(selectedTickets)
        .filter(([_, quantity]) => quantity > 0)
        .map(async ([ticketTypeId, quantity]) => {
          const ticket = tickets.find(t => t.id === ticketTypeId);
          const totalPrice = ticket ? (parseFloat(ticket.price) * quantity).toFixed(2) : "0.00";
          
          const response = await apiRequest("POST", "/api/bookings", {
            eventId: id,
            ticketTypeId,
            quantity,
            attendeeName,
            attendeeEmail,
            totalPrice,
          });
          return await response.json();
        });

      const results = await Promise.all(bookingPromises);
      return results[0] as Booking;
    },
    onSuccess: (data) => {
      setBooking(data);
      queryClient.invalidateQueries({ queryKey: ["/api/events", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/events", id, "tickets"] });
      toast({
        title: "Booking successful!",
        description: "Your tickets have been booked. Check your email for confirmation.",
      });
    },
    onError: () => {
      toast({
        title: "Booking failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleTicketQuantityChange = (ticketId: string, quantity: number) => {
    setSelectedTickets((prev) => ({
      ...prev,
      [ticketId]: Math.max(0, quantity),
    }));
  };

  const totalTickets = Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = tickets.reduce((sum, ticket) => {
    const qty = selectedTickets[ticket.id] || 0;
    return sum + (parseFloat(ticket.price) * qty);
  }, 0);

  const handleBooking = () => {
    if (!attendeeName || !attendeeEmail) {
      toast({
        title: "Missing information",
        description: "Please provide your name and email.",
        variant: "destructive",
      });
      return;
    }

    if (totalTickets === 0) {
      toast({
        title: "No tickets selected",
        description: "Please select at least one ticket.",
        variant: "destructive",
      });
      return;
    }

    bookingMutation.mutate();
  };

  if (eventLoading || ticketsLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-6 py-16">
          <p className="text-muted-foreground">Loading event details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold mb-4">Event not found</h1>
          <p className="text-muted-foreground">The event you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const eventImage = categoryImages[event.category] || musicImage;
  const startDate = new Date(event.startDate);
  const endDate = event.endDate ? new Date(event.endDate) : null;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  if (booking) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-6 py-16">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-3xl">Booking Confirmed!</CardTitle>
              <CardDescription>
                Your tickets have been successfully booked
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted p-8 rounded-lg text-center">
                <div className="text-6xl font-mono font-bold mb-2" data-testid="text-qr-code">
                  {booking.qrCode}
                </div>
                <p className="text-sm text-muted-foreground">Your booking QR code</p>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">{formatDate(startDate)}</p>
                  <p className="text-sm text-muted-foreground">{event.venue}</p>
                </div>

                <Separator />

                <div>
                  <p className="text-sm">
                    <span className="font-semibold">Name:</span> {booking.attendeeName}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Email:</span> {booking.attendeeEmail}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Tickets:</span> {booking.quantity}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Total:</span> ${totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => window.location.href = "/"}
                className="w-full"
                data-testid="button-back-home"
              >
                Back to Home
              </Button>
            </CardFooter>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="relative h-96 overflow-hidden">
        <img
          src={eventImage}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <Badge className="mb-4" data-testid="badge-category">
              {event.category}
            </Badge>
            <h1 className="text-5xl font-bold text-white mb-2" data-testid="text-event-title">
              {event.title}
            </h1>
            <p className="text-white/90 text-lg">{event.organizerName}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                  {event.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Date & Time</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(startDate)} at {formatTime(startDate)}
                      {endDate && ` - ${formatTime(endDate)}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">{event.venue}</p>
                    <p className="text-sm text-muted-foreground">{event.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Attendees</p>
                    <p className="text-sm text-muted-foreground">
                      {event.attendeeCount || 0} people attending
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ticket className="w-5 h-5" />
                  Select Tickets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {tickets.map((ticket) => {
                  const available = ticket.quantity - ticket.quantitySold;
                  const selected = selectedTickets[ticket.id] || 0;

                  return (
                    <Card key={ticket.id}>
                      <CardContent className="p-4 space-y-2">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-semibold" data-testid={`text-ticket-${ticket.id}`}>
                              {ticket.name}
                            </h4>
                            {ticket.description && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {ticket.description}
                              </p>
                            )}
                          </div>
                          <p className="font-bold text-lg">${parseFloat(ticket.price).toFixed(2)}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground">
                            {available} available
                          </p>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                handleTicketQuantityChange(ticket.id, selected - 1)
                              }
                              disabled={selected === 0}
                              data-testid={`button-decrease-${ticket.id}`}
                            >
                              -
                            </Button>
                            <span className="w-8 text-center" data-testid={`text-quantity-${ticket.id}`}>
                              {selected}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                handleTicketQuantityChange(ticket.id, selected + 1)
                              }
                              disabled={selected >= available}
                              data-testid={`button-increase-${ticket.id}`}
                            >
                              +
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </CardContent>
            </Card>

            {totalTickets > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Your Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      data-testid="input-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      data-testid="input-email"
                    />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tickets ({totalTickets})</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span data-testid="text-total-price">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={handleBooking}
                    disabled={bookingMutation.isPending}
                    data-testid="button-book-tickets"
                  >
                    {bookingMutation.isPending ? "Processing..." : "Book Tickets"}
                  </Button>
                </CardFooter>
              </Card>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
