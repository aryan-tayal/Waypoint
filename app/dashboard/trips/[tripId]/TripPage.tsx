"use client";
import TripInfo from "./TripInfo";
import { changeDays } from "@/actions/day";
import { editTrip, deleteTrip } from "@/actions/trips";
import { redirect } from "next/navigation";
import DayList from "./day/DayList";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { useState, useReducer, useEffect } from "react";
import dayReducer from "./day/DayReducer";
import { v4 as uuid } from "uuid";

interface CalendarItem {
  date: Date;
  day: DayDTO | undefined;
}

const TripPage = ({
  initialTrip,
  days,
}: {
  initialTrip: TripDTO;
  days: DayDTO[];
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
  const handleTripInfoSave = async () => {
    await editTrip(trip.id, trip);
  };
  const handleSave = async () => {
    const days = tripDays
      .map((d) => {
        if (d && d.day) {
          return d.day;
        }
      })
      .filter((d) => d?.id) as DayDTO[];
    await handleTripInfoSave();
    await changeDays(days);
    redirect(`/trips/${trip.id}`);
  };
  const handleTripInfoEdit = (data: Partial<TripDTO>) => {
    setTrip((prev) => ({ ...prev, ...data }));
  };
  const checkCalender = (startDate: Date, endDate: Date | undefined) => {
    const toCut = tripDays.filter(
      (d) =>
        d.day &&
        (new Date(d.date.toDateString()) < new Date(startDate.toDateString()) ||
          (endDate
            ? new Date(d.date.toDateString()) > new Date(endDate.toDateString())
            : false)),
    );
    if (toCut.length) {
      console.log("Delete days before changing date", toCut);
      return false;
    }
    return true;
  };
  useEffect(() => {
    dispatch({
      type: "rebuild-calendar",
      startDate: trip.startDate,
      endDate: trip.endDate,
    });
  }, [trip.startDate, trip.endDate]);
  return (
    <div>
      <TripInfo
        {...trip}
        handleSave={handleSave}
        handleTripInfoEdit={handleTripInfoEdit}
        handleTripInfoSave={handleTripInfoSave}
        checkCalender={checkCalender}
      />
      <DayList days={tripDays} dispatch={dispatch} tripId={trip.id} />
      <form action={handleSave}>
        <button type="submit">Save Trip</button>
      </form>
      <form action={handleDelete}>
        <button type="submit">Delete Trip</button>
      </form>
    </div>
  );
};

export default TripPage;
