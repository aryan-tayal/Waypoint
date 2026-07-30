"use client";
import { useState } from "react";
interface TripInfoProps {
  id: string;
  title: string;
  startDate: string;
  endDate: string | null;
  isPublic: boolean;
}

const TripInfo = (props: TripInfoProps) => {
  const [tripInfo, setTripInfo] = useState(props);
  return (
    <div>
      Trip # {tripInfo.id}
      <input type="text" readOnly value={tripInfo.title} />
      <span>
        {tripInfo.startDate} {tripInfo.endDate && ` - ${tripInfo.endDate}`}
      </span>
      <span>{tripInfo.endDate ? "Completed" : "Ongoing"}</span>
    </div>
  );
};

export default TripInfo;
