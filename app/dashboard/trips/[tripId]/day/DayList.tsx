"use client";
import type { DayDTO } from "@/types/day";
import type { DayReducerAction } from "./DayReducer";
import Block from "@/types/block";
import CalenderDay from "./CalenderDay";

interface CalendarItem {
  date: Date;
  day: DayDTO | undefined;
}

interface DayListProps {
  days: CalendarItem[];
  dispatch(action: DayReducerAction): void;
  tripId: string;
}
const DayList = ({ days, dispatch, tripId }: DayListProps) => {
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
    </div>
  );
};

export default DayList;
