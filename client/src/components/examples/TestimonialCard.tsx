import { TestimonialCard } from '../TestimonialCard'
import avatarImage from "@assets/generated_images/Testimonial_avatar_woman_6fb25ac7.png";

export default function TestimonialCardExample() {
  return (
    <div className="max-w-md">
      <TestimonialCard
        id="1"
        name="Sarah Johnson"
        role="Event Attendee"
        avatar={avatarImage}
        quote="EventHub made finding and attending events so easy! The interface is beautiful and I love how I can discover events I never knew existed."
        rating={5}
      />
    </div>
  )
}
