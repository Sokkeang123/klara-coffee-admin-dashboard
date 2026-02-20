"use client";

import {
  Badge,
  Card,
  TextInput,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

export default function FeedbackPage() {
  const feedbacks = [
    { id: "F-01", customer: "John", rating: 5, comment: "Great service!", date: "2026-02-20" },
    { id: "F-02", customer: "Sok", rating: 4, comment: "Nice coffee.", date: "2026-02-18" },
    { id: "F-03", customer: "Dara", rating: 3, comment: "Okay, but slow.", date: "2026-02-15" },
  ];

  const ratingColor = (rating) => {
    if (rating >= 4) return "success";
    if (rating === 3) return "warning";
    return "failure";
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Customer Feedback</h1>
          <p className="text-sm text-gray-500">View customer reviews and ratings</p>
        </div>

        <div className="flex w-full gap-2 md:w-auto">
          <TextInput className="w-full md:w-72" placeholder="Search feedback..." />
        </div>
      </div>

      {/* Table */}
      <Card>
        <Table hoverable>
          <TableHead>
            <TableRow>
              <TableHeadCell>ID</TableHeadCell>
              <TableHeadCell>Customer</TableHeadCell>
              <TableHeadCell>Rating</TableHeadCell>
              <TableHeadCell>Comment</TableHeadCell>
              <TableHeadCell>Date</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {feedbacks.map((f) => (
              <TableRow key={f.id} className="bg-white">
                <TableCell className="font-medium text-gray-900">{f.id}</TableCell>
                <TableCell>{f.customer}</TableCell>
                <TableCell>
                  <Badge color={ratingColor(f.rating)}>{f.rating}/5</Badge>
                </TableCell>
                <TableCell>{f.comment}</TableCell>
                <TableCell>{f.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}