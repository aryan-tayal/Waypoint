import ProfileForm from "./ProfileForm";
import getProfile from "@/services/dashboard/profile/profile";
const page = async () => {
  const user = await getProfile();
  return (
    <div>
      {user && (
        <>
          Profile <ProfileForm user={user} />
        </>
      )}
    </div>
  );
};

export default page;
