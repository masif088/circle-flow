"use client";
import Invoice3Details from "@/components/ecommerce/invoices/invoice3/Invoice3Details";
import Invoice3Header from "@/components/ecommerce/invoices/invoice3/Invoice3Header";
import Invoice3ItemsTable from "@/components/ecommerce/invoices/invoice3/Invoice3ItemsTable";
import Invoice3Summary from "@/components/ecommerce/invoices/invoice3/Invoice3Summary";
import React from "react";
import { Table } from "reactstrap";

const Page = () => {
  return (
    <div className="invoice3-table">
      <Table className="table-wrapper">
        <tbody>
          <Invoice3Header />
          <Invoice3Details />
          <Invoice3ItemsTable />
          <Invoice3Summary />
        </tbody>
      </Table>
    </div>
  );
};

export default Page;
