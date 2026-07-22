import { getExploreTrips } from "@/services/explore/explore";
import TripCardLarge from "../components/TripCardLarge";

const Explore = async () => {
  const trips = await getExploreTrips();
  console.log(trips);
  return (
    <div>
      {!trips || trips.length == 0 ? (
        "No trips found."
      ) : (
        <div>
          {trips.map((trip) => (
            <TripCardLarge key={trip.id} {...trip} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;
