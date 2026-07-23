import ProfileForm from "./ProfileForm";
import UpdatePasswordForm from "./UpdatePasswordForm";
import getProfile from "@/services/dashboard/profile/profile";
const page = async () => {
  const user = await getProfile();
  return (
    <div>
      {user && (
        <>
          Profile <ProfileForm user={user} />
          <UpdatePasswordForm password={user.password} />
        </>
      )}
    </div>
  );
};

export default page;
