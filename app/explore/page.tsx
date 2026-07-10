import { getExploreTrips } from "@/services/explore/explore";
import Link from "next/link";

const Explore = async () => {
  const trips = await getExploreTrips();
  return (
    <div>
      {!trips || trips.length == 0 ? (
        "No trips found."
      ) : (
        <ul>
          {trips.map((t) => (
            <li key={String(t._id)}>
              <Link href={`/trips/${t._id}`}>{t.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Explore;
