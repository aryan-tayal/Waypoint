"use client";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { useState } from "react";
interface TripInfoProps {
  id: string;
  bio: string;
  title: string;
  startDate: string;
  endDate: string | null;
  isPublic: boolean;
  handleSave(days: DayDTO[], data: Partial<TripDTO>): void;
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
  const [tripInfo, setTripInfo] = useState(props);
  const handleTripEdit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (editTripInfo) {
      props.handleSave([], tripInfo);
    }
    setEditTripInfo((p) => !p);
  };
  const handleStartDateChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    setTripInfo((p) => ({
      ...p,
      startDate: new Date(target.value).toDateString(),
    }));
  };
  const handleEndDateChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    setTripInfo((p) => ({
      ...p,
      endDate: new Date(target.value).toDateString(),
    }));
  };
  return (
    <div>
      Trip # {tripInfo.id}
      {!editTripInfo ? (
        <div>
          <h1>{tripInfo.title}</h1>
          <p>{tripInfo.bio}</p>
          <span>
            {tripInfo.startDate} {tripInfo.endDate && ` - ${tripInfo.endDate}`}
          </span>
          <span>{tripInfo.endDate ? "Completed" : "Ongoing"}</span>
        </div>
      ) : (
        <div>
          <input
            type="text"
            value={tripInfo.title}
            onChange={(e) =>
              setTripInfo((p) => ({ ...p, title: e.target.value }))
            }
          />
          <textarea
            onChange={(e) =>
              setTripInfo((p) => ({ ...p, bio: e.target.value }))
            }
            value={tripInfo.bio}
          ></textarea>
          <div>
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              value={convertToDate(tripInfo.startDate)}
              id="startDate"
              onChange={handleStartDateChange}
            />
          </div>
          <div>
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              value={tripInfo.endDate ? convertToDate(tripInfo.endDate) : ""}
              id="endDate"
              onChange={handleEndDateChange}
            />
          </div>
          <button onClick={() => setTripInfo((p) => ({ ...p, endDate: null }))}>
            Clear End Date
          </button>
          <span>
            {tripInfo.startDate} {tripInfo.endDate && ` - ${tripInfo.endDate}`}
          </span>
          <span>{tripInfo.endDate ? "Completed" : "Ongoing"}</span>
        </div>
      )}
      <form onSubmit={handleTripEdit}>
        <button>{!editTripInfo ? "Edit Trip Data" : "Done"}</button>
      </form>
    </div>
  );
};

export default TripInfo;
