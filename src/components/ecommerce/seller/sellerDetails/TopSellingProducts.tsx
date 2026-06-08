import { SearchTableButton } from "@/constants";
import { TopSellingProductsColumn, TopSellingProductsData } from "@/data/ecommerce/Seller";
import { TopSellingProductsDataType } from "@/types/ecommerceType";
import dynamic from "next/dynamic";
import React, { Fragment, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
const DataTable = dynamic<IDataTableProps<TopSellingProductsDataType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const TopSellingProducts = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = TopSellingProductsData.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <Fragment>
        <div className="dataTables_filter d-flex align-items-center">
          <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            placeholder="Search"
            value={filterText}
            />
            </div>
        </div>
      </Fragment>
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
        padding: "10px",
        color: "#75758A",
      },
    },
  };

  return (
    <Col sm="12">
      <Card className="heading-space">
        <h5 className="card-header card-no-border">Top Selling Products</h5>
        <CardBody className="px-0 pt-0">
          <div className="list-product vendor-selling-table">
            <div className="recent-table table-responsive custom-scrollbar">
              <DataTable data={filteredItems} columns={TopSellingProductsColumn} customStyles={DataCustomStyles} paginationPerPage={6} selectableRows selectableRowsHighlight responsive={true} persistTableHead pagination subHeader subHeaderWrap subHeaderAlign={Alignment.RIGHT} subHeaderComponent={subHeaderComponentMemo} className="custom-scrollbar main-custom-table" />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TopSellingProducts;
