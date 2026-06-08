"use client";
import Invoice4Details from "@/components/ecommerce/invoices/invoice4/Invoice4Details";
import Invoice4Header from "@/components/ecommerce/invoices/invoice4/Invoice4Header";
import Invoice4ItemsTable from "@/components/ecommerce/invoices/invoice4/Invoice4ItemsTable";
import Invoice4Summary from "@/components/ecommerce/invoices/invoice4/Invoice4Summary";
import React from "react";
import { Table } from "reactstrap";

const Page = () => {
  return (
    <div className="invoice4-table">
      <Table className="table-wrapper">
        <tbody>
          <Invoice4Header />
          <Invoice4Details />
          <Invoice4ItemsTable />
          <Invoice4Summary />
        </tbody>
      </Table>
    </div>
  );
};

export default Page;
