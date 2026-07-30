"use client";
import TripInfo from "./TripInfo";
import { changeDays } from "@/actions/day";
import { editTrip, deleteTrip } from "@/actions/trips";
import { redirect } from "next/navigation";
import DayList from "./day/DayList";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { useState, useReducer } from "react";
import dayReducer from "./day/DayReducer";
import { v4 as uuid } from "uuid";

interface CalendarItem {
  date: Date;
  day: DayDTO | undefined;
}

const TripPage = ({
  initialTrip,
  days,
  //   handleDelete,
  handleSave,
}: {
  initialTrip: TripDTO;
  days: DayDTO[];
  //   handleDelete(): void;
  handleSave(): void;
}) => {
  const [trip, setTrip] = useState({ ...initialTrip, days });
  const dayMap = new Map(
    days.map((day) => [new Date(day.date).toDateString(), day]),
  );
  const calendar: CalendarItem[] = [];
  const start = new Date(trip.startDate);
  const end = trip.endDate ? new Date(trip.endDate) : new Date();
  for (
    let date = new Date(start);
    date <= end;
    date.setDate(date.getDate() + 1)
  ) {
    calendar.push({
      date: new Date(date),
      day: dayMap.get(date.toDateString()),
    });
  }
  const [tripDays, dispatch] = useReducer(
    dayReducer,
    calendar.map((c) => {
      if (c.day) {
        return {
          date: new Date(c.date),
          day: {
            ...c.day,
            blocks: c.day.blocks.map((b) => ({ ...b, clientId: uuid() })),
          },
        };
      } else {
        return c;
      }
    }),
  );
  const handleDelete = async () => {
    if (await deleteTrip(trip.id)) {
      redirect("/dashboard/trips");
    }
  };
  const handleTripInfoEdit = (data: Partial<TripDTO>) => {
    setTrip((prev) => ({ ...prev, ...data }));
  };
  return (
    <div>
      <TripInfo
        {...trip}
        handleSave={handleSave}
        handleTripInfoEdit={handleTripInfoEdit}
      />
      <DayList
        days={tripDays}
        dispatch={dispatch}
        tripId={trip.id}
        handleSave={handleSave}
      />
      <form action={handleDelete}>
        <button type="submit">Delete Trip</button>
      </form>
    </div>
  );
};

export default TripPage;
