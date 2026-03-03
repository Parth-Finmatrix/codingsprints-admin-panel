"use client";
import { BreadcrumbItem } from "@/components/ui/breadcrumb";
import { ChevronRight, Slash } from "lucide-react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbItems({ items }: { items: BreadcrumbItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="text-muted-foreground mx-2 flex items-center space-x-2 p-4 text-xs">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center">
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-foreground transition-colors text-sm"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground text-sm">{item.label}</span>
            )}
            {index < items.length - 1 && (
              <ChevronRight className="mx-2 h-4 w-4" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
