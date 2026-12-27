import { redirect } from "next/navigation";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { requireUser } from "@/lib/session";

async function Redirector(): Promise<null> {
  const user = await requireUser();
  redirect(`/dashboard/${user.role}`);
}

export default function Page() {
  return <Suspense fallback={<Loading />}><Redirector /></Suspense>;
}