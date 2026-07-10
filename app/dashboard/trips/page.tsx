import { getAllTrips } from "@/services/dashboard/trips";
import Link from "next/link";
import { notFound } from "next/navigation";

const Trips = async () => {
  const trips = await getAllTrips();
  return (
    <div>
      All Trips <Link href="/dashboard/trips/new">New Trip</Link>
      {!trips || trips.length == 0 ? (
        "No trips added."
      ) : (
        <ul>
          {trips.map((t) => (
            <li>
              <Link href={`/trips/${t._id}`}>{t.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Trips;
