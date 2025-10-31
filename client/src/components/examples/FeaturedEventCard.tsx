import { FeaturedEventCard } from '../FeaturedEventCard'
import musicImage from "@assets/generated_images/Music_event_category_image_aa99042c.png";

export default function FeaturedEventCardExample() {
  return (
    <div className="max-w-2xl">
      <FeaturedEventCard
        id="1"
        title="Electric Dreams Music Festival"
        image={musicImage}
        date="August 20-22, 2025"
        venue="Riverside Festival Grounds"
        attendees="15,000+"
        category="Music"
        isLarge={true}
      />
    </div>
  )
}
