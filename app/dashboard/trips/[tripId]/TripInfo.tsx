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
          >
            {tripInfo.bio}
          </textarea>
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
