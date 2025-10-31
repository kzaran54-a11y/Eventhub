import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface TicketForm {
  name: string;
  description: string;
  price: string;
  quantity: string;
}

const categories = ["Music", "Business", "Food", "Arts", "Sports", "Tech"];

export default function CreateEvent() {
  const { toast } = useToast();
  const [_, navigate] = useLocation();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [venue, setVenue] = useState("");
  const [address, setAddress] = useState("");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [organizerName, setOrganizerName] = useState("");

  const [tickets, setTickets] = useState<TicketForm[]>([
    { name: "", description: "", price: "", quantity: "" },
  ]);

  const createEventMutation = useMutation({
    mutationFn: async () => {
      const startDateTime = new Date(`${startDate}T${startTime}`);
      const endDateTime = endDate && endTime ? new Date(`${endDate}T${endTime}`) : null;

      const eventResponse = await apiRequest("POST", "/api/events", {
        title,
        description,
        category,
        venue,
        address,
        startDate: startDateTime.toISOString(),
        endDate: endDateTime?.toISOString() || null,
        organizerId: "temp-organizer-id",
        organizerName,
        status: "published",
      });

      const event = await eventResponse.json();

      const ticketPromises = tickets
        .filter((ticket) => ticket.name && ticket.price && ticket.quantity)
        .map(async (ticket) => {
          const response = await apiRequest("POST", `/api/events/${event.id}/tickets`, {
            name: ticket.name,
            description: ticket.description || null,
            price: parseFloat(ticket.price).toFixed(2),
            quantity: parseInt(ticket.quantity),
          });
          return response.json();
        });

      await Promise.all(ticketPromises);
      return event;
    },
    onSuccess: (event) => {
      toast({
        title: "Event created!",
        description: "Your event has been successfully created.",
      });
      navigate(`/events/${event.id}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create event. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addTicket = () => {
    setTickets([...tickets, { name: "", description: "", price: "", quantity: "" }]);
  };

  const removeTicket = (index: number) => {
    if (tickets.length > 1) {
      setTickets(tickets.filter((_, i) => i !== index));
    }
  };

  const updateTicket = (index: number, field: keyof TicketForm, value: string) => {
    const newTickets = [...tickets];
    newTickets[index][field] = value;
    setTickets(newTickets);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !category || !venue || !address || !startDate || !startTime || !organizerName) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const hasValidTicket = tickets.some(
      (ticket) => ticket.name && ticket.price && ticket.quantity
    );

    if (!hasValidTicket) {
      toast({
        title: "No tickets",
        description: "Please add at least one ticket type.",
        variant: "destructive",
      });
      return;
    }

    createEventMutation.mutate();
  };

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">
            Create Event
          </h1>
          <p className="text-muted-foreground mb-8">
            Fill in the details below to create your event
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
                <CardDescription>Basic information about your event</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title *</Label>
                  <Input
                    id="title"
                    placeholder="Summer Music Festival 2025"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    data-testid="input-title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your event in detail..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    data-testid="input-description"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger data-testid="select-category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organizer">Organizer Name *</Label>
                    <Input
                      id="organizer"
                      placeholder="Your Name or Organization"
                      value={organizerName}
                      onChange={(e) => setOrganizerName(e.target.value)}
                      data-testid="input-organizer"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
                <CardDescription>Where will your event take place?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="venue">Venue Name *</Label>
                  <Input
                    id="venue"
                    placeholder="Madison Square Garden"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    data-testid="input-venue"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    placeholder="123 Main St, New York, NY 10001"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    data-testid="input-address"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Date & Time</CardTitle>
                <CardDescription>When will your event occur?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Start Date *</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      data-testid="input-start-date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="start-time">Start Time *</Label>
                    <Input
                      id="start-time"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      data-testid="input-start-time"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End Date (Optional)</Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      data-testid="input-end-date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="end-time">End Time (Optional)</Label>
                    <Input
                      id="end-time"
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      data-testid="input-end-time"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Ticket Types
                  <Button
                    type="button"
                    size="sm"
                    onClick={addTicket}
                    data-testid="button-add-ticket"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Ticket
                  </Button>
                </CardTitle>
                <CardDescription>Create different ticket tiers for your event</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {tickets.map((ticket, index) => (
                  <div key={index} className="space-y-4">
                    {index > 0 && <Separator />}
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Ticket Type {index + 1}</h4>
                      {tickets.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTicket(index)}
                          data-testid={`button-remove-ticket-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`ticket-name-${index}`}>Ticket Name *</Label>
                        <Input
                          id={`ticket-name-${index}`}
                          placeholder="General Admission"
                          value={ticket.name}
                          onChange={(e) => updateTicket(index, "name", e.target.value)}
                          data-testid={`input-ticket-name-${index}`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`ticket-price-${index}`}>Price ($) *</Label>
                        <Input
                          id={`ticket-price-${index}`}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="25.00"
                          value={ticket.price}
                          onChange={(e) => updateTicket(index, "price", e.target.value)}
                          data-testid={`input-ticket-price-${index}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`ticket-quantity-${index}`}>Quantity *</Label>
                        <Input
                          id={`ticket-quantity-${index}`}
                          type="number"
                          min="1"
                          placeholder="100"
                          value={ticket.quantity}
                          onChange={(e) => updateTicket(index, "quantity", e.target.value)}
                          data-testid={`input-ticket-quantity-${index}`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`ticket-description-${index}`}>Description (Optional)</Label>
                        <Input
                          id={`ticket-description-${index}`}
                          placeholder="Access to main floor"
                          value={ticket.description}
                          onChange={(e) => updateTicket(index, "description", e.target.value)}
                          data-testid={`input-ticket-description-${index}`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button
                type="submit"
                size="lg"
                disabled={createEventMutation.isPending}
                data-testid="button-create-event"
              >
                {createEventMutation.isPending ? "Creating..." : "Create Event"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => navigate("/")}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
