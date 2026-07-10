"use client";
import { createTrip } from "@/actions/trips";
import { useForm } from "react-hook-form";
import { redirect } from "next/navigation";

const NewTripForm = ({}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const handleCreateTrip = async (data) => {
    const { id } = await createTrip(data);
    redirect(`/trips/${id}`);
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
