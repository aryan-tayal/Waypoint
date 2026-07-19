import { getAllTrips } from "@/services/dashboard/trips/trips";
import type { TripDTO } from "@/types/trip";
import Link from "next/link";

const Trips = async () => {
  const trips: TripDTO[] = await getAllTrips();
  return (
    <div>
      All Trips <Link href="/dashboard/trips/new">New Trip</Link>
      {!trips || trips.length == 0 ? (
        "No trips added."
      ) : (
        <ul>
          {trips.map((t) => (
            <li key={t.id}>
              <Link href={`/trips/${t.id}`}>{t.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Trips;
