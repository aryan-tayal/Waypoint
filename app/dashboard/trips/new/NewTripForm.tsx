"use client";
import { CldUploadButton } from "next-cloudinary";
import type { CloudinaryUploadWidgetInfo } from "next-cloudinary";
import { createTrip } from "@/actions/trips";
import { useForm } from "react-hook-form";
import { redirect } from "next/navigation";
import { useState } from "react";

interface FormData {
  title: string;
  startDate: string;
  endDate?: string;
  bio: string;
  isPublic: boolean;
}

const NewTripForm = ({}) => {
  const [uploadedImage, setUploadedImage] = useState<File>();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const handleFileChange = (e: React.ChangeEvent) => {
    const target = e.target as HTMLInputElement;
    if (target.files) {
      setUploadedImage(target.files[0]);
    }
  };
  const handleCreateTrip = async (data: FormData) => {
    if (!uploadedImage) {
      return console.log("Add Cover Image");
    }
    const trip = await createTrip({
      ...data,
      coverImg: uploadedImage,
    });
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
        <label htmlFor="title">Trip Bio</label>
        <textarea {...register("bio", { required: true })}></textarea>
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
        {uploadedImage && "image uploaded"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
        />
        {/* {uploadedImage && "image uploaded"}
        <CldUploadButton
          uploadPreset="waypoint"
          options={{
            folder: "/waypoint/covers",
            maxFiles: 1,
            maxFileSize: 5 * 1024 * 1024,
            resourceType: "image",
          }}
          onSuccess={(result) => {
            if (result.info && typeof result.info !== "string") {
              setUploadedImage(result.info);
            }
          }}
          onQueuesEnd={(result, { widget }) => {
            widget.close();
          }}
        >
          Upload Image
        </CldUploadButton> */}
      </div>
      <div>
        <button type="submit">Create</button>
      </div>
    </form>
  );
};

export default NewTripForm;
