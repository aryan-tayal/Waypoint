"use client";
import { createTrip } from "@/actions/trips";
import { useForm } from "react-hook-form";
import { redirect } from "next/navigation";

interface FormData {
  title: string;
  startDate: string;
  endDate?: string;
  isPublic: boolean;
}

const NewTripForm = ({}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const handleCreateTrip = async (data: FormData) => {
    const trip = await createTrip(data);
    redirect(`/dashboard/trips/${trip?.id}`);
  };
  return (
    <form onSubmit={handleSubmit(handleCreateTrip)}>
      <div>
        <label htmlFor="title">Trip Title</label>
        <input
          type="text"
          id="title"
          {...register("title", { required: true })}
        />
      </div>
      <div>
        <label htmlFor="startDate">Start Date</label>
        <input
          type="date"
          id="startDate"
          {...register("startDate", { required: true })}
        />
      </div>
      <div>
        <label htmlFor="endDate">End Date</label>
        <input type="date" id="endDate" {...register("endDate")} />
      </div>
      <div>
        <label htmlFor="isPublic">Make Public</label>
        <input type="checkbox" id="isPublic" {...register("isPublic")} />
      </div>
      <div>
        <button type="submit">Create</button>
      </div>
    </form>
  );
};

export default NewTripForm;
