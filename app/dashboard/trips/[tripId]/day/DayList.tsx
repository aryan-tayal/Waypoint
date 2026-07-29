"use client";
import { changeDays } from "@/actions/day";
import DayEditor from "./DayEditor";
import type { DayDTO } from "@/types/day";
import { useEffect, useReducer, useState } from "react";
import { v4 as uuid } from "uuid";
import Block from "@/types/block";
import dayReducer from "./DayReducer";
import CalenderDay from "./CalenderDay";

interface DayListProps {
  days: DayDTO[];
  tripId: string;
  tripStartDate: string;
  tripEndDate: string | null;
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
  const convertToDateInput = (date: Date): string =>
    `${date.getFullYear()}-${date.getMonth() < 10 ? "0" : ""}${date.getMonth() + 1}-${date.getDate() + 1 < 10 ? "0" : ""}${date.getDate()}`;
  const [newDayDate, setNewDayDate] = useState(new Date(tripStartDate));
  const handleDateChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    setNewDayDate(new Date(target.value));
  };
  const handleAddDay = (e: React.SubmitEvent, date: string) => {
    e.preventDefault();
    dispatch({
      type: "add",
      date,
      tripId,
    });
  };
  const handleDayDateChange = (e: React.ChangeEvent, id: string) => {
    const target = e.target as HTMLInputElement;
    dispatch({ type: "date", id, target });
  };
  const handleBlockChange = (id: string, newBlocks: Block[]) => {
    dispatch({ type: "block-change", id, newBlocks });
  };
  const addDaysToDb = async (e: React.SubmitEvent) => {
    e.preventDefault();
    await changeDays(tripDays);
  };
  useEffect(() => {
    const last = tripDays.at(-1);

    setNewDayDate(
      last && last.date
        ? new Date(
            new Date(last.date).setDate(new Date(last.date).getDate() + 1),
          )
        : new Date(tripStartDate),
    );
  }, [tripDays]);

  return (
    <div>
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
      {/* {tripDays.length
        ? tripDays.map((d, i) => (
            <DayEditor
              {...d}
              key={d.id}
              number={i + 1}
              dayId={d.id}
              handleDayDelete={() => dispatch({ type: "delete", id: d.id })}
              handleBlockChange={handleBlockChange}
              handleDuplicate={() => dispatch({ type: "duplicate", id: d.id })}
              handleDayDateChange={handleDayDateChange}
              blocks={d.blocks}
            />
          ))
        : "No days added"} */}
      {/* <form onSubmit={handleAddDay}>
        <label htmlFor="newDayDate">Date for New Day</label>
        <input
          type="date"
          id="newDayDate"
          value={convertToDateInput(newDayDate)}
          onChange={handleDateChange}
        />
        <button>Add Day</button>
      </form> */}
      <form onSubmit={addDaysToDb}>
        <button>Save Trip</button>
      </form>
    </div>
  );
};

export default DayList;
