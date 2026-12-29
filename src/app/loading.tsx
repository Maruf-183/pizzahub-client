import { Pizza } from "lucide-react";

export default function Loading() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-32 text-primary">
      <Pizza className="size-12 animate-spin [animation-duration:1.2s]" />
      <p className="animate-pulse text-sm font-medium">Warming up the oven...</p>
    </div>
  );
}