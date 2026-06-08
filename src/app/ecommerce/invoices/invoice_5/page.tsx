"use client";
import Invoice5Details from "@/components/ecommerce/invoices/invoice5/Invoice5Details";
import Invoice5Header from "@/components/ecommerce/invoices/invoice5/Invoice5Header";
import Invoice5ItemsTable from "@/components/ecommerce/invoices/invoice5/Invoice5ItemsTable";
import Invoice5Summary from "@/components/ecommerce/invoices/invoice5/Invoice5Summary";
import React from "react";
import { Table } from "reactstrap";

const Page = () => {
  return (
    <div className="invoice5-table">
      <Table className="table-wrapper">
        <tbody>
          <Invoice5Header />
          <Invoice5Details />
          <Invoice5ItemsTable />
          <Invoice5Summary />
        </tbody>
      </Table>
    </div>
  );
};

export default Page;
