import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

export default async function CustomerDetailPage({ params }) {
  const { id } = await params;

  const orders = [
    { orderId: "1123", item: "Latte Coffee", status: "Delivered", total: 12 },
    { orderId: "1124", item: "Green Tea", status: "In progress", total: 8 },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Customer Detail</h1>
        <p className="text-sm text-gray-500">Customer ID: {id}</p>
      </div>

      <Card>
        <p className="font-medium">Order History</p>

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
              <TableRow key={o.orderId} className="bg-white">
                <TableCell className="font-medium text-gray-900">{o.orderId}</TableCell>
                <TableCell>{o.item}</TableCell>
                <TableCell>{o.status}</TableCell>
                <TableCell>${o.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}