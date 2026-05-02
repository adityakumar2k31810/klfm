import Navbar from "../components/Navbar";
import { getUser } from "@/lib/getUser";
import { redirect } from "next/navigation";

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  if (!user) redirect("/owner-login");
  if (user.role !== "owner") redirect("/manager/recents");

  return (
    <>
      <Navbar role="owner" />
      {children}
    </>
  );
}