import { getTrip, deleteTrip } from "@/services/trips/[tripId]";
import { notFound, redirect } from "next/navigation";
import LocationBlock from "./Blocks/LocationBlock";
import TextBlock from "./Blocks/TextBlock";
import BudgetBlock from "./Blocks/BudgetBlock";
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
  const handleDelete = async () => {
    "use server";
    if (await deleteTrip(tripId)) {
      redirect("/dashboard/trips");
    }
  };
  return (
    <div>
      Trip # {String(trip._id)}
      <h1>{trip.title}</h1>
      <span>
        {trip.startDate.toDateString()}{" "}
        {trip.endDate && ` - ${trip.endDate.toDateString()}`}
      </span>
      <span>{trip.endDate ? "Completed" : "Ongoing"}</span>
      <LocationBlock />
      <TextBlock />
      <BudgetBlock />
      <form action={handleDelete}>
        <button type="submit">Delete Trip</button>
      </form>
    </div>
  );
};

export default Trip;
