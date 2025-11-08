import StatsCard from '../StatsCard';
import { Plane } from 'lucide-react';

export default function StatsCardExample() {
  return <StatsCard icon={Plane} label="Total Trips" value={12} />;
}
