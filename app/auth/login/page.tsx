"use client";
import { loginGoogle, loginCredentials } from "@/actions/auth";
import { useForm } from "react-hook-form";
import Link from "next/link";
interface FormData {
  email: string;
  password: string;
}
const page = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const handleCredentialLogin = async (data: FormData) => {
    await loginCredentials(data);
  };
  return (
    <div>
      <p>You are not signed in. </p>
      <button onClick={loginGoogle}>Sign in with google</button>
      <form onSubmit={handleSubmit(handleCredentialLogin)}>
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
        <button>Login with Credentials</button>
      </form>
      <Link href="/auth/signup">Create new account</Link>
    </div>
  );
};

export default page;
