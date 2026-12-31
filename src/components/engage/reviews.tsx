"use client";

import { Heart, Star } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";

type Data = { reviews: { name: string; rating: number; comment: string; at: string }[]; rating: number; restaurantRating: number; restaurantCount: number };

export function Reviews({ itemId }: { itemId: string }) {
  const { data: session } = authClient.useSession();
  const [data, setData] = useState<Data | null>(null);
  const [saved, setSaved] = useState(false);
  const customer = session?.user.role === "customer";

  const load = useCallback(() => {
    api<Data>(`/reviews/${itemId}`).then(setData).catch(() => {});
  }, [itemId]);

  useEffect(load, [load]);
  useEffect(() => {
    if (customer) api<{ _id: string }[]>("/favorites").then((list) => setSaved(list.some((row) => row._id === itemId))).catch(() => {});
  }, [customer, itemId]);

  async function toggle() {
    try {
      const result = await api<{ saved: boolean }>(`/favorites/${itemId}`, { method: "PUT" });
      setSaved(result.saved);
      toast.success(result.saved ? "Added to wishlist" : "Removed from wishlist");
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      await api(`/reviews/${itemId}`, { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      toast.success("Review saved");
      form.reset();
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  if (!data) return <div className="mt-10 h-32 animate-pulse rounded-xl bg-muted" />;

  return (
    <section className="mt-10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-bold">Reviews</h2>
        {customer && (
          <button onClick={toggle} className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold">
            <Heart className={`size-4 ${saved ? "fill-primary text-primary" : ""}`} />
            {saved ? "In wishlist" : "Add to wishlist"}
          </button>
        )}
      </div>
      <p className="flex items-center gap-1 text-sm">
        <Star className="size-4 fill-primary text-primary" />
        Item {data.rating || "-"} ({data.reviews.length}) | Restaurant {data.restaurantRating || "-"} ({data.restaurantCount})
      </p>
      {customer && (
        <form onSubmit={submit} className="space-y-3 rounded-xl border bg-card p-4">
          <select name="rating" aria-label="Rating" className="rounded-md border bg-card p-2 text-sm">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 && "s"}</option>)}
          </select>
          <textarea name="comment" required minLength={3} maxLength={300} placeholder="Share your experience" aria-label="Comment" rows={3} className="w-full rounded-md border bg-card p-2 text-sm" />
          <button className={btnPrimary}>Submit Review</button>
        </form>
      )}
      {!data.reviews.length && <p className="text-muted-foreground">No reviews yet.</p>}
      {data.reviews.map((review) => (
        <article key={review.at} className="rounded-xl border bg-card p-4 text-sm">
          <p className="font-semibold">{review.name} - {review.rating}/5</p>
          <p className="mt-1">{review.comment}</p>
        </article>
      ))}
    </section>
  );
}
