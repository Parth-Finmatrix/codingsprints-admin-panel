import { cn } from "@/lib/utils";
import Link from "next/link";

export function DropdownItem({
  href,
  title,
  desc,
  icon,
}: {
  href: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted",
        )}
      >
        <div className="mt-1 text-primary">{icon}</div>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </Link>
    </li>
  );
}
