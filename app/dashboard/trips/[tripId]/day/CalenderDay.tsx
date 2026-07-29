"use client";
import type { DayDTO } from "@/types/day";
import type Block from "@/types/block";
import DayEditor from "./DayEditor";

const CalenderDay = ({
  date,
  day,
  handleAddDay,
  handleDeleteDay,
  handleBlockChange,
}: {
  date: Date;
  day: DayDTO | undefined;
  handleAddDay(e: React.ChangeEvent, date: string): void;
  handleDeleteDay(): void;
  handleBlockChange(id: string, blocks: Block[]): void;
}) => {
  return (
    <div>
      <h2>{date.toDateString()}</h2>
      {day ? (
        <DayEditor
          {...day}
          dayId={day.id}
          handleDeleteDay={handleDeleteDay}
          handleBlockChange={handleBlockChange}
        />
      ) : (
        <form onSubmit={(e) => handleAddDay(e, date.toDateString())}>
          <button>Add Day Content</button>
        </form>
      )}
    </div>
  );
};

export default CalenderDay;
