"use client";
import { changeDays } from "@/actions/day";
import DayEditor from "./DayEditor";
import type { DayDTO } from "@/types/Day";
import { useState } from "react";
import { v4 as uuid } from "uuid";
import Block from "@/types/block";
interface DayListProps {
  days: DayDTO[];
  tripId: string;
  tripStartDate: string;
}
const DayList = ({ days, tripStartDate, tripId }: DayListProps) => {
  const [tripDays, setTripDays] = useState(
    days.map((day) => ({
      ...day,
      blocks: day.blocks.map((b) => ({ ...b, clientId: uuid() })),
    })),
  );
  const date = new Date(tripStartDate);
  const [newDayDate, setNewDayDate] = useState(
    `${date.getFullYear()}-${date.getMonth() < 10 ? "0" : ""}${date.getMonth() + 1}-${date.getDate() + 1 < 10 ? "0" : ""}${date.getDate()}`,
  );
  const handleAddDay = (e: React.SubmitEvent) => {
    e.preventDefault();

    setTripDays((prev) => [
      ...prev,
      {
        id: uuid(),
        date: newDayDate,
        blocks: [],
        trip: tripId,
      },
    ]);
  };

  const handleDateChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    setNewDayDate(target.value);
  };
  const handleDayDateChange = (e: React.ChangeEvent, id: string) => {
    const target = e.target as HTMLInputElement;
    console.log(new Date(target.value).toDateString());
    setTripDays((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, date: new Date(target.value).toDateString() } : d,
      ),
    );
  };
  const handleDayDelete = (id: string) => {
    setTripDays((prev) => prev.filter((d) => id !== d.id));
  };
  const handleDayDuplicate = (id: string) => {
    setTripDays((prev) => {
      const index = prev.findIndex((d) => d.id === id);
      if (index === -1) return prev;
      const original = prev[index];
      const duplicate: DayDTO = {
        ...structuredClone(original),
        id: uuid(),
      };

      return [...prev.slice(0, index + 1), duplicate, ...prev.slice(index + 1)];
    });
  };
  const handleBlockChange = (id: string, newBlocks: Block[]) => {
    setTripDays((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          return { ...d, blocks: newBlocks };
        } else {
          return d;
        }
      }),
    );
  };
  const addDaysToDb = async (e: React.SubmitEvent) => {
    e.preventDefault();
    await changeDays(tripDays);
  };
  return (
    <div>
      {tripDays.length
        ? tripDays.map((d, i) => (
            <DayEditor
              {...d}
              key={d.id}
              number={i + 1}
              dayId={d.id}
              handleDayDelete={() => handleDayDelete(d.id)}
              handleBlockChange={handleBlockChange}
              handleDuplicate={handleDayDuplicate}
              handleDayDateChange={handleDayDateChange}
              blocks={d.blocks}
            />
          ))
        : "No days added"}
      <form onSubmit={handleAddDay}>
        <label htmlFor="newDayDate">Date for New Day</label>
        <input
          type="date"
          id="newDayDate"
          value={newDayDate}
          onChange={handleDateChange}
        />
        <button>Add Day</button>
      </form>
      <form onSubmit={addDaysToDb}>
        <button>Save Trip</button>
      </form>
    </div>
  );
};

export default DayList;
