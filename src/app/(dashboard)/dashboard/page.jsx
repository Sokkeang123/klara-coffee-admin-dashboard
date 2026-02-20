import { Card } from "flowbite-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6 ">
      <div>
        <h1 className="text-3xl font-semibold text-amber-950">Dashboard</h1>
        <h2 className="text-sm  text-amber-950">
          Welcome back!
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card>
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="text-2xl font-semibold">75</p>
        </Card>

        <Card>
          <p className="text-sm text-gray-500">Delivered</p>
          <p className="text-2xl font-semibold">357</p>
        </Card>

        <Card>
          <p className="text-sm text-gray-500">Canceled</p>
          <p className="text-2xl font-semibold">65</p>
        </Card>

        <Card>
          <p className="text-sm text-gray-500">Revenue</p>
          <p className="text-2xl font-semibold">$128</p>
        </Card>
      </div>
    </div>
  );
}