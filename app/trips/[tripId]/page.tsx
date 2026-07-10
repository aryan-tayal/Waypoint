import { getTrip } from "@/services/trips/[tripId]";
import { notFound } from "next/navigation";
// Types
interface TripProps {
  params: Promise<{ tripId: string }>;
}
// Component
const Trip = async ({ params }: TripProps) => {
  const { tripId } = await params;
  const trip = await getTrip(tripId);
  if (!trip) {
    notFound();
  }
  return (
    <div>
      Trip # {String(trip._id)}
      <h1>{trip.title}</h1>
      <span>
        {trip.startDate.toDateString()}{" "}
        {trip.endDate && ` - ${trip.endDate.toDateString()}`}
      </span>
      <span>{trip.endDate ? "Completed" : "Ongoing"}</span>
    </div>
  );
};

export default Trip;
