import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Music, Briefcase, Utensils, Palette, Trophy, Laptop } from "lucide-react";
import { useLocation } from "wouter";

const categories = [
  { id: "all", label: "All Events", icon: null },
  { id: "music", label: "Music", icon: Music },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "food", label: "Food & Drink", icon: Utensils },
  { id: "arts", label: "Arts", icon: Palette },
  { id: "sports", label: "Sports", icon: Trophy },
  { id: "tech", label: "Tech", icon: Laptop },
];

export function CategoryPills() {
  const [selected, setSelected] = useState("all");
  const [_, navigate] = useLocation();

  const handleCategoryClick = (categoryId: string, categoryLabel: string) => {
    setSelected(categoryId);
    if (categoryId === "all") {
      navigate("/discover");
    } else {
      navigate(`/discover?category=${encodeURIComponent(categoryLabel)}`);
    }
  };

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex gap-2 py-4 px-6">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selected === category.id;
          return (
            <Badge
              key={category.id}
              variant={isSelected ? "default" : "secondary"}
              className="cursor-pointer whitespace-nowrap px-4 py-2 hover-elevate"
              onClick={() => handleCategoryClick(category.id, category.label)}
              data-testid={`category-${category.id}`}
            >
              {Icon && <Icon className="h-4 w-4 mr-2" />}
              {category.label}
            </Badge>
          );
        })}
      </div>
    </div>
  );
}
