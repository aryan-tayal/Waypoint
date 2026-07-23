"use client";
import changePassword from "@/actions/user/passwordChange";
import { useForm } from "react-hook-form";

interface PasswordForm {
  prevPwd?: string;
  newPwd: string;
}

const UpdatePasswordForm = ({ password }: { password: string | null }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordForm>();
  const handleUpdatePassword = async (data: PasswordForm) => {
    await changePassword(data);
  };
  return (
    <form onSubmit={handleSubmit(handleUpdatePassword)}>
      <h2>Change Password</h2>
      {password && (
        <div>
          <label htmlFor="prevPwd">Previous Password</label>
          <input
            type="password"
            id="prevPwd"
            {...register("prevPwd", { required: true })}
          />
        </div>
      )}
      <div>
        <label htmlFor="newPwd">New Password</label>
        <input
          type="password"
          id="newPwd"
          {...register("newPwd", { required: true })}
        />
      </div>
      <button>Save</button>
    </form>
  );
};

export default UpdatePasswordForm;
