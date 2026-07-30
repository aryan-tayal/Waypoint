import { getTrip, deleteTrip } from "@/services/trips/[tripId]";
import { notFound, redirect } from "next/navigation";
import DayList from "./day/DayList";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { auth } from "@/auth";
import TripInfo from "./TripInfo";
import { changeDays } from "@/actions/day";
// Types
interface TripProps {
  params: Promise<{ tripId: string }>;
}
// Component
const Trip = async ({ params }: TripProps) => {
  const session = await auth();

  const { tripId } = await params;
  const { trip, days }: { trip: TripDTO; days: DayDTO[] } =
    await getTrip(tripId);
  if (!trip) {
    notFound();
  }
  if (session?.user.id !== trip.owner) {
    redirect("/dashboard");
  }
  const handleDelete = async () => {
    "use server";
    if (await deleteTrip(tripId)) {
      redirect("/dashboard/trips");
    }
  };
  const handleSave = async (days: DayDTO[]) => {
    "use server";
    await changeDays(days);
  };
  return (
    <div>
      <TripInfo {...trip} />
      <DayList
        days={days}
        tripId={trip.id}
        tripStartDate={trip.startDate}
        tripEndDate={trip.endDate}
        handleSave={handleSave}
      />
      <form action={handleDelete}>
        <button type="submit">Delete Trip</button>
      </form>
    </div>
  );
};

export default Trip;
