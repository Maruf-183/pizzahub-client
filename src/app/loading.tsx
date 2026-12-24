export default function Loading() {
  return (
    <div className="flex justify-center py-32" role="status" aria-label="Loading">
      <div className="size-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
    </div>
  );
}
