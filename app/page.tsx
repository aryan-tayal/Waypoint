import { auth } from "@/auth";
import Link from "next/link";

const Home = async () => {
  const session = await auth();
  if (session) {
    return <main>Hello {session.user.name}</main>;
  }
  return <Link href="/auth/login">Login</Link>;
};
export default Home;
