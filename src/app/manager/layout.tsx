import Navbar from "../components/Navbar";
import { getUser } from "@/lib/getUser";
import { redirect } from "next/navigation";

export default async function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  if (!user) redirect("/manager-login");
  if (user.role !== "manager") redirect("/owner/validate");

  return (
    <>
      <Navbar role="manager" />
      {children}
    </>
  );
}