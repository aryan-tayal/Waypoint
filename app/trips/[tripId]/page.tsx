import { auth } from "@/auth";
import { getTrip } from "@/services/trips/[tripId]";
import Link from "next/link";

interface TripProps {
  params: Promise<{ tripId: string }>;
}

const page = async ({ params }: TripProps) => {
  const { tripId } = await params;
  const session = await auth();
  const trip = await getTrip(tripId);
  console.log(trip);
  return (
    <div>
      Trip #{tripId}
      {session?.user.id === trip.trip.owner && (
        <Link href={`/dashboard/trips/${tripId}`}>Edit Trip</Link>
      )}
    </div>
  );
};

export default page;
