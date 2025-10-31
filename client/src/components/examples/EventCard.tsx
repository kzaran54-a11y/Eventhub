import { EventCard } from '../EventCard'
import musicImage from "@assets/generated_images/Music_event_category_image_aa99042c.png";

export default function EventCardExample() {
  return (
    <div className="max-w-sm">
      <EventCard
        id="1"
        title="Summer Music Festival 2025"
        image={musicImage}
        date="July 15, 2025 • 6:00 PM"
        venue="Central Park Amphitheater"
        price="$45 - $120"
        category="Music"
      />
    </div>
  )
}
