import TripCard from '../TripCard';
import heroImage from '@assets/generated_images/Santorini_Greece_destination_3ead03a2.png';

export default function TripCardExample() {
  return (
    <TripCard
      id="1"
      destination="Santorini, Greece"
      imageUrl={heroImage}
      startDate="Jun 15, 2025"
      endDate="Jun 22, 2025"
      totalCost={2450}
      status="upcoming"
      onClick={() => console.log('Trip clicked')}
    />
  );
}
