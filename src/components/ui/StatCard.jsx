import { Card } from "flowbite-react";

export default function StatCard({ title, value, hint }) {
  return (
    <Card className="h-full">
      <div className="space-y-1">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-semibold">{value}</p>
        {hint && <p className="text-xs text-gray-500">{hint}</p>}
      </div>
    </Card>
  );
}