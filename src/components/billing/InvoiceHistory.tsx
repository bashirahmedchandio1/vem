"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Invoice {
  id: string;
  stripe_invoice_id: string;
  amount: number;
  currency: string;
  status: string;
  paid: boolean;
  created_at: string;
  due_date?: string;
  invoice_url?: string;
  invoice_pdf_url?: string;
}

interface InvoiceHistoryProps {
  invoices: Invoice[];
}

const formatCurrency = (amount: number, currency: string = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount / 100);
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const getStatusBadge = (status: string, paid: boolean) => {
  if (paid) {
    return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
  }

  switch (status) {
    case "paid":
      return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
    case "open":
      return <Badge className="bg-red-100 text-red-800">Pending</Badge>;
    case "draft":
      return <Badge className="bg-gray-100 text-gray-800">Draft</Badge>;
    case "uncollectible":
      return <Badge className="bg-red-100 text-red-800">Uncollectible</Badge>;
    case "void":
      return <Badge className="bg-gray-100 text-gray-800">Void</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export function InvoiceHistory({ invoices }: InvoiceHistoryProps) {
  if (!invoices || invoices.length === 0) {
    return (
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle>Payment history</CardTitle>
          <CardDescription>
            No invoices yet. Your first invoice will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 py-8 text-center">
            Invoices will be listed once you activate a subscription.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle>Payment history</CardTitle>
        <CardDescription>
          Your recent invoices and billing transactions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <span className="text-sm font-mono text-gray-600">
                      {invoice.stripe_invoice_id.slice(-8).toUpperCase()}
                    </span>
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(invoice.amount, invoice.currency)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(invoice.status, invoice.paid)}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {formatDate(invoice.created_at)}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {invoice.due_date ? formatDate(invoice.due_date) : "N/A"}
                  </TableCell>
                  <TableCell className="text-right">
                    {invoice.invoice_pdf_url && (
                      <Button variant="ghost" size="sm" asChild>
                        <a
                          href={invoice.invoice_pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Download PDF
                        </a>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
