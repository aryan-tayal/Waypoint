"use client";

import { register as registerAction } from "@/actions/auth";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  password: string;
  email: string;
}

const page = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const handleSignUp = (data: FormData) => {
    registerAction(data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(handleSignUp)}>
        <input
          type="text"
          placeholder="Enter Name"
          {...register("name", { required: true })}
        />
        <input
          type="email"
          placeholder="Enter Email"
          {...register("email", { required: true })}
        />
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <button>Sign Up</button>
      </form>
    </div>
  );
};

export default page;
