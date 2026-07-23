"use client";
import { UserDTO } from "@/types/user";
import { useForm } from "react-hook-form";

const UpdatePasswordForm = ({ password }: { password: string | null }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  return (
    <form>
      <h2>Change Password</h2>
      {password && (
        <div>
          <label htmlFor="prevPwd">Previous Password</label>
          <input type="password" id="prevPwd" />
        </div>
      )}
      <div>
        <label htmlFor="newPwd">New Password</label>
        <input type="password" id="newPwd" />
      </div>
      <button>Save</button>
    </form>
  );
};

export default UpdatePasswordForm;
