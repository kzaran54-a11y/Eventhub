import { StatsCard } from '../StatsCard'
import { Users } from 'lucide-react'

export default function StatsCardExample() {
  return (
    <div className="max-w-sm">
      <StatsCard
        id="attendees"
        title="Total Attendees"
        value="12,543"
        icon={Users}
        trend="+12% from last month"
      />
    </div>
  )
}
