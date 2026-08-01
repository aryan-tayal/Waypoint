"use client";
import { useForm } from "react-hook-form";
import { profileUpdate } from "@/actions/user/profile";
import { UserDTO } from "@/types/user";

const ProfileForm = ({
  user,
}: {
  user: Omit<UserDTO, "followers" | "following">;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name,
      email: user?.email,
      bio: user?.bio,
      password: user?.password,
      isPublic: user?.isPublic,
    },
  });
  const handleProfileUpdate = (data: Partial<UserDTO>) => {
    profileUpdate(user.id, data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(handleProfileUpdate)}>
        <div>
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            {...register("name", { required: true })}
          />
        </div>
        <div>
          <label htmlFor="name">Email</label>
          <input
            type="email"
            id="email"
            {...register("email", { required: true })}
            readOnly
          />
        </div>
        <div>
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" {...register("bio")}></textarea>
        </div>
        <button>Update Profile</button>
      </form>
    </div>
  );
};

export default ProfileForm;
