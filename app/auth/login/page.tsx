import { login } from "@/lib/auth";

const page = () => {
  return (
    <div>
      <p>You are not signed in. </p>
      <button onClick={login}>Sign in with google</button>
    </div>
  );
};

export default page;
