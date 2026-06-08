"use client";
import InvoiceDetails from "@/components/ecommerce/invoices/invoice1/InvoiceDetails";
import InvoiceHeader from "@/components/ecommerce/invoices/invoice1/InvoiceHeader";
import InvoiceItemsTable from "@/components/ecommerce/invoices/invoice1/InvoiceItemsTable";
import InvoiceSummary from "@/components/ecommerce/invoices/invoice1/InvoiceSummary";
import React from "react";
import { Table } from "reactstrap";

const Page = () => {
  return (
    <div className="main-invoice-1">
      <Table className="table-wrapper">
        <tbody>
          <InvoiceHeader />
          <InvoiceDetails />
          <InvoiceItemsTable />
          <InvoiceSummary />
        </tbody>
      </Table>
    </div>
  );
};

export default Page;
