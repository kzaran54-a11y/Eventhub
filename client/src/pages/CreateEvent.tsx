import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEventSchema } from "@shared/schema";
import { z } from "zod";

interface TicketForm {
  name: string;
  description: string;
  price: string;
  quantity: string;
}

const categories = ["Music", "Business", "Food", "Arts", "Sports", "Tech"];

const eventFormSchema = insertEventSchema.extend({
  startDate: z.string().min(1, "Start date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endDate: z.string().optional(),
  endTime: z.string().optional(),
}).refine((data) => {
  if (data.startDate && data.startTime) {
    const startDateTime = new Date(`${data.startDate}T${data.startTime}`);
    return !isNaN(startDateTime.getTime());
  }
  return false;
}, {
  message: "Invalid start date/time",
  path: ["startDate"],
});

type EventFormValues = z.infer<typeof eventFormSchema>;

export default function CreateEvent() {
  const { toast } = useToast();
  const [_, navigate] = useLocation();

  const [tickets, setTickets] = useState<TicketForm[]>([
    { name: "", description: "", price: "", quantity: "" },
  ]);

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      venue: "",
      address: "",
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
      organizerId: "temp-organizer-id",
      organizerName: "",
      status: "published",
    },
  });

  const createEventMutation = useMutation({
    mutationFn: async (data: EventFormValues) => {
      const startDateTime = new Date(`${data.startDate}T${data.startTime}`);
      const endDateTime = data.endDate && data.endTime ? new Date(`${data.endDate}T${data.endTime}`) : null;

      const eventResponse = await apiRequest("POST", "/api/events", {
        title: data.title,
        description: data.description,
        category: data.category,
        venue: data.venue,
        address: data.address,
        startDate: startDateTime.toISOString(),
        endDate: endDateTime?.toISOString() || null,
        organizerId: "temp-organizer-id",
        organizerName: data.organizerName,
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

  const onSubmit = (data: EventFormValues) => {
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

    createEventMutation.mutate(data);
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

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
                <CardDescription>Basic information about your event</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Event Title *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Summer Music Festival 2025"
                          {...field}
                          data-testid="input-title"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your event in detail..."
                          rows={5}
                          {...field}
                          data-testid="input-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="organizerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Organizer Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your Name or Organization"
                            {...field}
                            data-testid="input-organizer"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
                <CardDescription>Where will your event take place?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="venue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Venue Name *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Madison Square Garden"
                          {...field}
                          data-testid="input-venue"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="123 Main St, New York, NY 10001"
                          {...field}
                          data-testid="input-address"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Date & Time</CardTitle>
                <CardDescription>When will your event occur?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date *</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                            data-testid="input-start-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Time *</FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            {...field}
                            data-testid="input-start-time"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="endDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Date (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                            value={field.value || ""}
                            data-testid="input-end-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Time (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            {...field}
                            value={field.value || ""}
                            data-testid="input-end-time"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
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
          </Form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
