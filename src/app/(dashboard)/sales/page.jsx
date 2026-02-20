// "use client";

// import { Card, Select } from "flowbite-react";

// export default function SalesPage() {
//   return (
//     <div className="space-y-4">
//       <div>
//         <h1 className="text-xl font-semibold">Sales Reports</h1>
//         <p className="text-sm text-gray-500">Analyze sales performance</p>
//       </div>

//       <Card>
//         <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
//           <p className="font-medium">Sales Chart</p>
//           <Select className="md:w-56" defaultValue="month">
//             <option value="week">This Week</option>
//             <option value="month">This Month</option>
//             <option value="year">This Year</option>
//           </Select>
//         </div>

//         <div className="mt-3 h-64 rounded-lg border bg-gray-50" />
//         <p className="mt-2 text-sm text-gray-500">(Chart placeholder)</p>
//       </Card>
//     </div>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import { Card, Select } from "flowbite-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function SalesPage() {
  const [range, setRange] = useState("month");

  const data = useMemo(() => {
    if (range === "week") {
      return [
        { name: "Mon", sales: 20 },
        { name: "Tue", sales: 35 },
        { name: "Wed", sales: 28 },
        { name: "Thu", sales: 50 },
        { name: "Fri", sales: 45 },
        { name: "Sat", sales: 70 },
        { name: "Sun", sales: 60 },
      ];
    }
    if (range === "year") {
      return [
        { name: "Jan", sales: 120 },
        { name: "Feb", sales: 150 },
        { name: "Mar", sales: 180 },
        { name: "Apr", sales: 140 },
        { name: "May", sales: 210 },
        { name: "Jun", sales: 250 },
        { name: "Jul", sales: 230 },
        { name: "Aug", sales: 260 },
        { name: "Sep", sales: 220 },
        { name: "Oct", sales: 280 },
        { name: "Nov", sales: 300 },
        { name: "Dec", sales: 320 },
      ];
    }
    // month (default)
    return [
      { name: "Week 1", sales: 80 },
      { name: "Week 2", sales: 120 },
      { name: "Week 3", sales: 100 },
      { name: "Week 4", sales: 160 },
    ];
  }, [range]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Sales Reports</h1>
        <p className="text-sm text-gray-500">Analyze sales performance</p>
      </div>

      <Card>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="font-medium">Sales Chart</p>

          <Select
            className="md:w-56"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </Select>
        </div>

        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}