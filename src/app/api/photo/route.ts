export async function POST() {
  const meta = await fetch("https://foodish-api.com/api/images/pizza", { cache: "no-store" });
  if (!meta.ok) return new Response(null, { status: 502 });
  const { image } = await meta.json();
  const photo = await fetch(image);
  if (!photo.ok) return new Response(null, { status: 502 });
  return new Response(photo.body, {
    headers: { "Content-Type": photo.headers.get("content-type") ?? "image/jpeg" },
  });
}