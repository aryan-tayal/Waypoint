import Link from "next/link";

const Trips = () => {
  return (
    <div>
      All Trips <Link href="/dashboard/trips/new">New Trip</Link>
      <Link href="/trips/1">Trip #1</Link>
    </div>
  );
};

export default Trips;
