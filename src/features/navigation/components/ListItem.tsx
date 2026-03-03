import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import Link from "next/link";
import React from "react";

const NavListItem = ({
  title,
  children,
  href,
}: {
  title: string;
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block rounded-md p-3 hover:bg-muted transition"
        >
          <div className="text-sm font-medium">{title}</div>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};

export default NavListItem;
