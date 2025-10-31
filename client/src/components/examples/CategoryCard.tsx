import { CategoryCard } from '../CategoryCard'
import musicImage from "@assets/generated_images/Music_event_category_image_aa99042c.png";

export default function CategoryCardExample() {
  return (
    <div className="max-w-xs">
      <CategoryCard
        id="music"
        title="Music"
        image={musicImage}
        eventCount="1,234"
      />
    </div>
  )
}
