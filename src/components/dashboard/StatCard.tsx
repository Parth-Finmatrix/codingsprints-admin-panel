import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function StatCard({
  title,
  value,
  footer,
  icon: Icon,
}: {
  title: string;
  value: string;
  footer: string;
  icon: any;
}) {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>

      <CardContent className="flex flex-col justify-between flex-1">
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{footer}</p>
      </CardContent>
    </Card>
  );
}
