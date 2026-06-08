import { SearchTableButton } from "@/constants";
import { RecentTransactionsColumns, RecentTransactionsList } from "@/data/dashboard/ECommerce";
import { RecentTransactionsType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "./CommonDropdown";
const DataTable = dynamic<IDataTableProps<RecentTransactionsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const RecentTransactions = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = RecentTransactionsList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponent = useMemo(() => {
    return (
      <div className="header-top d-flex justify-content-between align-content-center w-100">
        <h5>Recent Transactions</h5>
        <div className="dataTables_filter d-flex align-items-center">
           <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            className="me-2"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            placeholder="Search"
            value={filterText}
            />
            </div>
          <CommonDropdown />
        </div>
      </div>
    );
  }, [filterText]);

  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
        paddingInline: "5px",
        paddingBlock: "10px",
      },
    },
    cells: {
      style: {
        fontSize: "14px",
        paddingInline: "20px",
        paddingBlock: "10px",
      },
    },
  };

  return (
    <Col xxl="9" className="box-col-12 ord-xl-iii box-ord-3">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0">
          <div className="px-0 pt-0 recent-transaction">
            <p></p>
            <div className="recent-table table-responsive custom-scrollbar">
              <DataTable
                data={filteredItems}
                columns={RecentTransactionsColumns}
                customStyles={DataCustomStyles}
                paginationPerPage={3}
                selectableRows
                selectableRowsHighlight
                responsive={true}
                persistTableHead
                pagination
                subHeader
                subHeaderWrap
                subHeaderAlign={Alignment.RIGHT}
                subHeaderComponent={subHeaderComponent}
                className="custom-scrollbar main-custom-table"
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default RecentTransactions;
