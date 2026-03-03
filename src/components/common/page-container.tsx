import { ScrollArea } from "@/components/ui/scroll-area";

export default function PageContainer({
  children,
  scrollable = true,
}: {
  children: React.ReactNode;
  scrollable?: boolean;
}) {
  if (!scrollable) {
    return <div className="p-4 md:px-6">{children}</div>;
  }

  return (
    <ScrollArea
      className="
        h-[calc(100dvh-64px-40px)]
      "
    >
      <div className="p-10 md:px-6">{children}</div>
    </ScrollArea>
  );
}
