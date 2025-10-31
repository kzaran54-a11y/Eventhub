import { Card } from "@/components/ui/card";
import { Search, Ticket, PartyPopper } from "lucide-react";

const steps = [
  {
    id: "discover",
    icon: Search,
    title: "Discover Events",
    description: "Browse thousands of events across various categories and find the perfect experience for you."
  },
  {
    id: "book",
    icon: Ticket,
    title: "Book Tickets",
    description: "Secure your spot with our simple and safe booking process. Get instant confirmation."
  },
  {
    id: "enjoy",
    icon: PartyPopper,
    title: "Enjoy the Experience",
    description: "Show your digital ticket and immerse yourself in unforgettable moments."
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" data-testid="text-how-title">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting started is easy. Find, book, and enjoy amazing events in just three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card key={step.id} className="p-8 text-center" data-testid={`card-step-${step.id}`}>
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid={`text-step-title-${step.id}`}>
                  {step.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-step-desc-${step.id}`}>
                  {step.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
