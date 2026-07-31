"use client";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { useRef, useState } from "react";
interface TripInfoProps {
  id: string;
  bio: string;
  title: string;
  startDate: string;
  endDate: string | null;
  isPublic: boolean;
  handleTripInfoEdit(data: Partial<TripDTO>): void;
  handleTripInfoSave(): void;
  handleSave(days: DayDTO[], data: Partial<TripDTO>): void;
  checkCalender(startDate: Date, endDate: Date): void;
}
const convertToDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const TripInfo = (props: TripInfoProps) => {
  const [editTripInfo, setEditTripInfo] = useState(false);
  const inputStartDate = useRef<HTMLInputElement>(null);
  const handleTripEdit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (editTripInfo) {
      props.handleTripInfoSave();
    }
    setEditTripInfo((p) => !p);
  };
  const handleStartDateChange = () => {
    if (inputStartDate.current) {
      props.checkCalender(
        new Date(inputStartDate.current.value),
        new Date(inputEndDate.current.value),
      );
      props.handleTripInfoEdit({
        startDate: new Date(inputStartDate.current.value).toDateString(),
      });
    }
  };
  const handleEndDateChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    props.handleTripInfoEdit({
      endDate: new Date(target.value).toDateString(),
    });
  };

  return (
    <div>
      Trip # {props.id}
      {!editTripInfo ? (
        <div>
          <h1>{props.title}</h1>
          <p>{props.bio}</p>
          <span>
            {props.startDate} {props.endDate && ` - ${props.endDate}`}
          </span>
          <span>{props.endDate ? "Completed" : "Ongoing"}</span>
        </div>
      ) : (
        <div>
          <input
            type="text"
            value={props.title}
            onChange={(e) =>
              props.handleTripInfoEdit({ title: e.target.value })
            }
          />
          <textarea
            onChange={(e) => props.handleTripInfoEdit({ bio: e.target.value })}
            value={props.bio}
          ></textarea>
          <div>
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              defaultValue={convertToDate(props.startDate)}
              id="startDate"
              onBlur={handleStartDateChange}
              ref={inputStartDate}
            />
          </div>
          <div>
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              value={props.endDate ? convertToDate(props.endDate) : ""}
              id="endDate"
              onChange={handleEndDateChange}
            />
          </div>
          <button onClick={() => props.handleTripInfoEdit({ endDate: null })}>
            Clear End Date
          </button>
          <span>
            {props.startDate} {props.endDate && ` - ${props.endDate}`}
          </span>
          <span>{props.endDate ? "Completed" : "Ongoing"}</span>
        </div>
      )}
      <form onSubmit={handleTripEdit}>
        <button>{!editTripInfo ? "Edit Trip Data" : "Done"}</button>
      </form>
    </div>
  );
};

export default TripInfo;
