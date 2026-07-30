"use client";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import type { DayReducerAction } from "./DayReducer";
import { useReducer } from "react";
import { v4 as uuid } from "uuid";
import Block from "@/types/block";
import dayReducer from "./DayReducer";
import CalenderDay from "./CalenderDay";

interface CalendarItem {
  date: Date;
  day: DayDTO | undefined;
}

interface DayListProps {
  days: CalendarItem[];
  dispatch(action: DayReducerAction): void;
  tripId: string;
  handleSave(days: DayDTO[], data: Partial<TripDTO>): void;
}
const DayList = ({ days, dispatch, tripId, handleSave }: DayListProps) => {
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
    // const days = tripDays
    //   .map((d) => {
    //     if (d && d.day) {
    //       return d.day;
    //     }
    //   })
    //   .filter((d) => d?.id) as DayDTO[];
    // handleSave(days, {});
  };
  return (
    <div>
      {days.filter((d) => d.day).length} of {days.length} days filled
      {days.map((d) => (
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
