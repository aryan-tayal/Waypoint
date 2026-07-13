"use client";
import DayEditor from "./DayEditor";
import type { DayDTO } from "@/types/Day";
import { useState } from "react";
import { v4 as uuid } from "uuid";
interface DayListProps {
  days: DayDTO[];
  tripId: string;
}
const DayList = ({ days, tripId }: DayListProps) => {
  const [tripDays, setTripDays] = useState(days);
  const [newDayDate, setNewDayDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const handleAddDay = (e: React.SubmitEvent) => {
    e.preventDefault();
    setTripDays((prev) => [
      ...prev,
      {
        id: uuid(),
        date: new Date(newDayDate).toDateString(),
        blocks: [],
        trip: tripId,
      },
    ]);
  };
  const handleDateChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    setNewDayDate(target.value);
  };
  const handleDayDelete = (id: string) => {
    setTripDays((prev) => prev.filter((d) => id !== d.id));
  };
  return (
    <div>
      {tripDays.length
        ? tripDays.map((d, i) => (
            <DayEditor
              key={d.id}
              number={i + 1}
              handleDayDelete={() => handleDayDelete(d.id)}
              {...d}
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
    </div>
  );
};

export default DayList;
