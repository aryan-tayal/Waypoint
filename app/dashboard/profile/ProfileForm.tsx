"use client";
import { useForm } from "react-hook-form";

interface User {
  id: string;
  name: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
}

const ProfileForm = ({ user }: { user: User }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name,
      email: user?.email,
      password: user?.password,
      isPublic: user?.isPublic,
    },
  });
  return (
    <div>
      <form onSubmit={handleSubmit((data) => console.log(data))}>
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
      </form>
    </div>
  );
};

export default ProfileForm;
