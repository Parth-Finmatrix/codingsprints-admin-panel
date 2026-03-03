import Link from "next/link";

export function MobileLink({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted"
    >
      {icon}
      {children}
    </Link>
  );
}
