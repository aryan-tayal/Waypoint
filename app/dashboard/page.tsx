import getDashboardData from "@/services/dashboard/dashboard";
import Link from "next/link";

const page = async () => {
  const { user, trips, followingTrips } = await getDashboardData();
  return (
    <div>
      <h1>{user!.name} Dashboard</h1>
      {trips.length
        ? trips.map((trip) => (
            <Link href={`/trip/${trip.id}`} key={trip.id}>
              {trip.title}
            </Link>
          ))
        : "No trips added"}
      {followingTrips.length
        ? trips.map((trip) => (
            <Link href={`/trip/${trip.id}`} key={trip.id}>
              {trip.title}
            </Link>
          ))
        : "No trips from following"}
    </div>
  );
};

export default page;
