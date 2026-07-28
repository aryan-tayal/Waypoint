import type { DayDTO } from "@/types/day";
import type { TripData } from "@/types/trip";

interface FlattenedDay extends DayDTO {
  tripId: string;
  tripTitle: string;
}

const Heatmap = ({ trips }: { trips: TripData[] }) => {
  const today = new Date();
  const upto = new Date(today);
  upto.setFullYear(upto.getFullYear() - 1);
  const dates: Date[] = [];
  for (
    let date = new Date(upto);
    date <= today;
    date.setDate(date.getDate() + 1)
  ) {
    dates.push(new Date(date));
  }
  const flattenedDays: FlattenedDay[] = [];
  for (let trip of trips) {
    for (let day of trip.days) {
      flattenedDays.push({ ...day, tripId: trip.id, tripTitle: trip.title });
    }
  }
  const dayMap = new Map(flattenedDays.map((day) => [day.date, day]));
  return (
    <div>
      Heatmap
      {dates.map((date) => {
        const key = date.toDateString();
        const day = dayMap.get(key);

        return <button key={key}>{day ? day.tripTitle : "No trip"}</button>;
      })}
    </div>
  );
};

export default Heatmap;
