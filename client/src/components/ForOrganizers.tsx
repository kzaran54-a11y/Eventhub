import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import organizerImage from "@assets/generated_images/Event_organizer_with_tablet_5d5600cc.png";

const benefits = [
  "Easy event creation and management",
  "Real-time analytics and insights",
  "Flexible ticketing options",
  "Seamless payment processing",
  "Mobile-friendly check-in",
  "24/7 customer support"
];

export function ForOrganizers() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={organizerImage} 
              alt="Event organizer using tablet" 
              className="rounded-lg w-full"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-4" data-testid="text-organizer-title">
              Create & Manage Events with Ease
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you're hosting a small workshop or a large conference, EventHub provides all the tools you need to make your event a success.
            </p>

            <Card className="p-6 mb-8">
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3" data-testid={`benefit-${index}`}>
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Button size="lg" data-testid="button-start-organizing">
              Start Organizing Events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
