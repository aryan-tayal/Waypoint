"use client";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { useReducer } from "react";
import { v4 as uuid } from "uuid";
import Block from "@/types/block";
import dayReducer from "./DayReducer";
import CalenderDay from "./CalenderDay";

interface DayListProps {
  days: DayDTO[];
  tripId: string;
  tripStartDate: string;
  tripEndDate: string | null;
  handleSave(days: DayDTO[], data: Partial<TripDTO>): void;
}
interface CalendarItem {
  date: Date;
  day: DayDTO | undefined;
}
const DayList = ({
  days,
  tripStartDate,
  tripEndDate,
  tripId,
  handleSave,
}: DayListProps) => {
  const dayMap = new Map(
    days.map((day) => [new Date(day.date).toDateString(), day]),
  );
  const calendar: CalendarItem[] = [];
  const start = new Date(tripStartDate);
  const end = tripEndDate ? new Date(tripEndDate) : new Date();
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
  const handleAddDay = (e: React.SubmitEvent, date: string) => {
    e.preventDefault();
    dispatch({
      type: "add",
      date,
      tripId,
    });
  };
  const handleBlockChange = (id: string, newBlocks: Block[]) => {
    dispatch({ type: "block-change", id, newBlocks });
  };
  const addDaysToDb = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const days = tripDays
      .map((d) => {
        if (d && d.day) {
          return d.day;
        }
      })
      .filter((d) => d?.id) as DayDTO[];
    handleSave(days, {});
  };
  return (
    <div>
      {tripDays.filter((d) => d.day).length} of {tripDays.length} days filled
      {tripDays.map((d) => (
        <CalenderDay
          date={d.date}
          day={d.day}
          handleAddDay={handleAddDay}
          handleDeleteDay={() =>
            dispatch({ type: "delete", date: d.date.toDateString() })
          }
          handleBlockChange={handleBlockChange}
          key={d.date.toDateString()}
        />
      ))}
      <form onSubmit={addDaysToDb}>
        <button>Save Trip</button>
      </form>
    </div>
  );
};

export default DayList;
