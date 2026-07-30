import { getTrip } from "@/services/trips/[tripId]";
import { notFound, redirect } from "next/navigation";
import DayList from "./day/DayList";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { auth } from "@/auth";

import TripPage from "./TripPage";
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
  // const handleDelete = async () => {
  //   "use server";
  //   if (await deleteTrip(trip.id)) {
  //     redirect("/dashboard/trips");
  //   }
  // };
  // const handleSave = async (days: DayDTO[], data: Partial<TripDTO>) => {
  //   "use server";
  //   if (days.length) {
  //     await changeDays(days);
  //   }
  //   await editTrip(trip.id, data);
  // };
  return (
    <TripPage
      initialTrip={trip}
      days={days}
      // handleDelete={handleDelete}
      // handleSave={handleSave}
    />
  );
};

export default Trip;
