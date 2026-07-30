"use client";
import TripInfo from "./TripInfo";
import { changeDays } from "@/actions/day";
import { editTrip } from "@/actions/trips";
import { deleteTrip } from "@/services/trips/[tripId]";
import { redirect } from "next/navigation";
import DayList from "./day/DayList";
import type { DayDTO } from "@/types/day";
import type { TripDTO } from "@/types/trip";
import { useState } from "react";
const TripPage = ({
  initialTrip,
  days,
  //   handleDelete,
  handleSave,
}: {
  initialTrip: TripDTO;
  days: DayDTO[];
  //   handleDelete(): void;
  handleSave(): void;
}) => {
  const [trip, setTrip] = useState({ ...initialTrip, days });
  const handleDelete = async () => {
    await deleteTrip(trip.id);
  };
  return (
    <div>
      <TripInfo {...trip} handleSave={handleSave} />
      <DayList
        days={days}
        tripId={trip.id}
        tripStartDate={trip.startDate}
        tripEndDate={trip.endDate}
        handleSave={handleSave}
      />
      <form action={handleDelete}>
        <button type="submit">Delete Trip</button>
      </form>
    </div>
  );
};

export default TripPage;
