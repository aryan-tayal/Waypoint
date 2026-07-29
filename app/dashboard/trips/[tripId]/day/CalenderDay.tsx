"use client";
import { DayDTO } from "@/types/day";
import DayEditor from "./DayEditor";

const CalenderDay = ({
  date,
  day,
  handleAddDay,
  handleDeleteDay,
}: {
  date: Date;
  day: DayDTO | undefined;
  handleAddDay(e: React.ChangeEvent, date: string): void;
  handleDeleteDay(): void;
}) => {
  return (
    <div>
      {date.toDateString()}
      {day ? (
        <DayEditor {...day} handleDeleteDay={handleDeleteDay} />
      ) : (
        <form onSubmit={(e) => handleAddDay(e, date.toDateString())}>
          <button>Add Day Content</button>
        </form>
      )}
    </div>
  );
};

export default CalenderDay;
