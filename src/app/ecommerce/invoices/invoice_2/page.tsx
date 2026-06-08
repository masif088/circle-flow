"use client";
import Invoice2Details from "@/components/ecommerce/invoices/invoice2/Invoice2Details";
import Invoice2ItemsTable from "@/components/ecommerce/invoices/invoice2/Invoice2ItemsTable";
import Invoice2Summary from "@/components/ecommerce/invoices/invoice2/Invoice2Summary";
import Invoice2Header from "@/components/ecommerce/invoices/invoice2/InvoiceHeader";
import React from "react";
import { Table } from "reactstrap";

const Page = () => {
  return (
    <div className="invoice2-table">
      <Table className="table-wrapper">
        <tbody>
          <Invoice2Header />
          <Invoice2Details />
          <Invoice2ItemsTable />
          <Invoice2Summary />
        </tbody>
      </Table>
    </div>
  );
};

export default Page;
