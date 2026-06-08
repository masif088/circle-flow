import { SearchTableButton } from "@/constants";
import { ShipmentTrackingColumns, ShipmentTrackingList } from "@/data/dashboard/Logistics";
import { ShipmentTrackingType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<ShipmentTrackingType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const ShipmentTracking = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = ShipmentTrackingList.filter((item) => {
    if (!filterText) return true;
    const searchTerm = filterText.toLowerCase();
    const candidateString = JSON.stringify(item).toLowerCase();
    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex header-top justify-content-between align-items-center w-100">
        <h5>Shipment Tracking</h5>
        <div className="dataTables_filter d-flex align-items-center">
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
        paddingInline: "5px",
        paddingBlock: "10px",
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
    <Col xl="7">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0 shipment-tracking-table">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={ShipmentTrackingColumns}
              customStyles={DataCustomStyles}
              selectableRows
              selectableRowsHighlight
              paginationPerPage={5}
              responsive={true}
              persistTableHead
              pagination
              subHeader
              subHeaderWrap
              subHeaderComponent={subHeaderComponentMemo}
              className="custom-scrollbar main-custom-table"
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ShipmentTracking;
