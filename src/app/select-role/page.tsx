import { redirect } from "next/navigation";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { getSession } from "@/lib/session";
import { RoleForm } from "./role-form";

async function SelectRole() {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  if (session.user.role) redirect(`/dashboard/${session.user.role}`);
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-8 text-center font-heading text-3xl font-bold">How will you use PizzaHub?</h1>
      <RoleForm />
    </div>
  );
}

export default function Page() {
  return <Suspense fallback={<Loading />}><SelectRole /></Suspense>;
}