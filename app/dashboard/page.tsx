import getDashboardData from "@/services/dashboard/dashboard";
import Link from "next/link";
import TripCardSmall from "../components/TripCardSmall";

const page = async () => {
  const { user, trips, followingTrips } = await getDashboardData();
  return (
    <div>
      <h1>{user!.name} Dashboard</h1>
      {trips.length
        ? trips.map((trip) => <TripCardSmall key={trip.id} {...trip} />)
        : "No trips added"}
      {followingTrips.length
        ? trips.map((trip) => <TripCardSmall key={trip.id} {...trip} />)
        : "No trips from following"}
    </div>
  );
};

export default page;
