import { SearchTableButton } from "@/constants";
import { BestSellersColumn, BestSellersList } from "@/data/dashboard/ECommerce";
import { BestSellersType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "./CommonDropdown";
const DataTable = dynamic<IDataTableProps<BestSellersType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const BestSellers = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = BestSellersList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="header-top w-100 d-flex justify-content-between align-content-center">
        <h5>Stock Report</h5>
        <div className="dataTables_filter d-flex align-items-center me-2">
           <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            className="me-2"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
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
      },
    },
    cells: {
      style: {
        fontSize: "14px",
        paddingInline: "10px",
        paddingBlock: "10px",
      },
    },
  };

  return (
    <Col xxl="5" md="6" className="box-col-6 ord-xl-ix box-ord-9">
      <Card>
        <CardBody className="px-0 pt-0">
          <p></p>
          <div className="seller-table table-responsive custom-scrollbar recent-table">
            <DataTable
              data={filteredItems}
              columns={BestSellersColumn}
              customStyles={DataCustomStyles}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              selectableRows
              selectableRowsHighlight
              responsive={true}
              persistTableHead
              pagination
              paginationPerPage={4}
              subHeader
              subHeaderWrap
              subHeaderAlign={Alignment.RIGHT}
              subHeaderComponent={subHeaderComponentMemo}
              className="custom-scrollbar main-custom-table"
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default BestSellers;
