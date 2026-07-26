import getDashboardData from "@/services/dashboard/dashboard";
import TripCardSmall from "../components/TripCardSmall";
import Heatmap from "../components/Heatmap/Heatmap";

const page = async () => {
  const { user, trips, followingTrips } = await getDashboardData();
  return (
    <div>
      <h1>{user!.name} Dashboard</h1>
      <div>
        <h2>Your Trips</h2>
        {trips.length
          ? trips.map((trip) => <TripCardSmall key={trip.id} {...trip} />)
          : "No trips added"}
      </div>
      <div>
        <h2>Following Trips</h2>
        {followingTrips.length
          ? followingTrips.map((trip) => (
              <TripCardSmall key={trip.id} {...trip} />
            ))
          : "No trips from following"}
      </div>
      <Heatmap createdAt={user!.createdAt} />
    </div>
  );
};

export default page;
