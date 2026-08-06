"use server";
import cloudinary from "@/lib/cloudinary";
import type { UploadApiResponse } from "cloudinary";

export const uploadImage = async (file: File, folder: string) => {
  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: `waypoint/${folder}`,
          resource_type: "image",
        },
        (error, result) => {
          if (error || !result) reject(error);
          else resolve(result);
        },
      )
      .end(buffer);
  });
  return result.public_id;
};
export const deleteImagesFolder = async (folder: string) => {
  await cloudinary.api.delete_resources_by_prefix(`waypoint/${folder}/`, {
    resource_type: "image",
    type: "upload",
  });
  await cloudinary.api.delete_folder(`${folder}/cover`);
  await cloudinary.api.delete_folder(`${folder}/days`);
  await cloudinary.api.delete_folder(folder);
};
export const deleteImage = async (publicId: string) => {
  return await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
    type: "upload",
  });
};
