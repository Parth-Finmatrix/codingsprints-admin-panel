import Link from "next/link";

const components = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description: "Interrupts the user with important content.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description: "Displays task completion progress.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description: "Layered sections of content.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description: "Displays contextual information.",
  },
];

export function MobileMenu() {
  return (
    <nav className="mt-6 flex flex-col gap-4">
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/docs">Docs</Link>

      <div>
        <p className="mb-2 text-sm font-semibold">Components</p>
        <div className="ml-2 flex flex-col gap-2 text-sm">
          {components.map((item) => (
            <Link key={item.title} href={item.href}>
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
