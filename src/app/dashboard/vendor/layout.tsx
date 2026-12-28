import Link from "next/link";

const links = [
  ["/dashboard/vendor", "Overview"],
  ["/dashboard/vendor/items", "My Menu Items"],
  ["/dashboard/vendor/items/new", "Add Menu Item"],
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row">
      <aside className="flex gap-1 overflow-x-auto border-b bg-card p-4 md:min-h-[70vh] md:w-56 md:flex-col md:border-b-0 md:border-r">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium hover:bg-accent">{label}</Link>
        ))}
      </aside>
      <div className="min-w-0 flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}