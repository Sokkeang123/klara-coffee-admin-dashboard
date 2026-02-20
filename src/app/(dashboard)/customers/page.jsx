"use client";

import Link from "next/link";
import {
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

export default function CustomersPage() {
  const customers = [
    { id: "1", name: "John Doe", phone: "012 345 678", orders: 12 },
    { id: "2", name: "Sok Keang", phone: "099 111 222", orders: 7 },
    { id: "3", name: "Dara", phone: "010 222 333", orders: 3 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Customers</h1>
          <p className="text-sm text-gray-500">Customer list and history</p>
        </div>

        <div className="flex w-full gap-2 md:w-auto">
          <TextInput className="w-full md:w-72" placeholder="Search customers..." />
          <Button>Add Customer</Button>
        </div>
      </div>

      <Card>
        <Table hoverable>
          <TableHead>
            <TableRow>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Total Orders</TableHeadCell>
              <TableHeadCell>Detail</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {customers.map((c) => (
              <TableRow key={c.id} className="bg-white">
                <TableCell className="font-medium text-gray-900">{c.name}</TableCell>
                <TableCell>{c.phone}</TableCell>
                <TableCell>{c.orders}</TableCell>
                <TableCell>
                  <Link className="text-blue-600 hover:underline" href={`/customers/${c.id}`}>
                    View
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}