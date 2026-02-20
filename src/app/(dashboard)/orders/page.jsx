"use client";

import {
  Badge,
  Button,
  Card,
  TextInput,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

export default function OrdersPage() {
  const orders = [
    { id: "1123", item: "Gourmet Grilled Skewers", status: "In progress", total: 40 },
    { id: "1124", item: "Latte Coffee", status: "Delivered", total: 12 },
    { id: "1125", item: "Green Tea", status: "Canceled", total: 8 },
  ];

  const badgeColor = (status) => {
    if (status === "Delivered") return "success";
    if (status === "Canceled") return "failure";
    return "warning";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Order Management</h1>
          <p className="text-sm text-gray-500">Track and manage all orders</p>
        </div>

        <div className="flex w-full gap-2 md:w-auto">
          <TextInput className="w-full md:w-72" placeholder="Search orders..." />
          <Button>Create Order</Button>
        </div>
      </div>

      <Card>
        <Table hoverable>
          <TableHead>
            <TableRow>
              <TableHeadCell>Order ID</TableHeadCell>
              <TableHeadCell>Item</TableHeadCell>
              <TableHeadCell>Status</TableHeadCell>
              <TableHeadCell>Total</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {orders.map((o) => (
              <TableRow key={o.id} className="bg-white">
                <TableCell className="font-medium text-gray-900">{o.id}</TableCell>
                <TableCell>{o.item}</TableCell>
                <TableCell>
                  <Badge color={badgeColor(o.status)}>{o.status}</Badge>
                </TableCell>
                <TableCell>${o.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}