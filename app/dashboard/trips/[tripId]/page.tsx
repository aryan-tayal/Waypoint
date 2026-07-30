import { getTrip } from "@/services/trips/[tripId]";
import { notFound, redirect } from "next/navigation";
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
  return <TripPage initialTrip={trip} days={days} />;
};

export default Trip;
