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

export default function InventoryPage() {
  const products = [
    { sku: "P-001", name: "Latte Coffee", stock: 24, status: "In Stock" },
    { sku: "P-002", name: "Green Tea", stock: 3, status: "Low Stock" },
    { sku: "P-003", name: "Chocolate Cake", stock: 0, status: "Out of Stock" },
  ];

  const badgeColor = (status) => {
    if (status === "In Stock") return "success";
    if (status === "Low Stock") return "warning";
    return "failure";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Inventory Management</h1>
          <p className="text-sm text-gray-500">Manage products & stock</p>
        </div>

        <div className="flex w-full gap-2 md:w-auto">
          <TextInput className="w-full md:w-72" placeholder="Search product..." />
          <Button>Add Product</Button>
        </div>
      </div>

      <Card>
        <Table hoverable>
          <TableHead>
            <TableRow>
              <TableHeadCell>SKU</TableHeadCell>
              <TableHeadCell>Product</TableHeadCell>
              <TableHeadCell>Stock</TableHeadCell>
              <TableHeadCell>Status</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {products.map((p) => (
              <TableRow key={p.sku} className="bg-white">
                <TableCell className="font-medium text-gray-900">{p.sku}</TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.stock}</TableCell>
                <TableCell>
                  <Badge color={badgeColor(p.status)}>{p.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}