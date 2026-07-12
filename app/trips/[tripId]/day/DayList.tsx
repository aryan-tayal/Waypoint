"use client";
import DayEditor from "./DayEditor";
import type { DayDTO } from "@/types/Day";
interface DayListProps {
  days: DayDTO[];
}
const DayList = ({ days }: DayListProps) => {
  return (
    <div>
      {days.length
        ? days.map((d, i) => <DayEditor key={d.id} number={i} />)
        : "No days added"}
    </div>
  );
};

export default DayList;
