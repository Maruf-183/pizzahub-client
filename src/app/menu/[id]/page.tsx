import { Suspense } from "react";
import Loading from "@/app/loading";
import { ItemDetails } from "@/components/menu/item-details";
import { requireUser } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

async function Details({ params }: Props) {
  await requireUser();
  const { id } = await params;
  return <ItemDetails id={id} />;
}

export default function Page(props: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Suspense fallback={<Loading />}><Details {...props} /></Suspense>
    </div>
  );
}