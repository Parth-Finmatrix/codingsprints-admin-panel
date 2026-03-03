import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { TrendingUp } from "lucide-react";

const weeklyData = [
  { day: "Mon", a: 30, b: 20 },
  { day: "Tue", a: 50, b: 35 },
  { day: "Wed", a: 80, b: 10 },
  { day: "Thu", a: 20, b: 15 },
  { day: "Fri", a: 45, b: 48 },
  { day: "Sat", a: 90, b: 65 },
  { day: "Sun", a: 60, b: 25 },
];

export function WeeklyPerformanceChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Weekly Performance</CardTitle>
        <Badge variant="outline" className="flex gap-1">
          <TrendingUp className="h-4 w-4" /> Last 7 days
        </Badge>
      </CardHeader>

      <CardContent className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="a" strokeWidth={3} />
            <Line type="monotone" dataKey="b" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
