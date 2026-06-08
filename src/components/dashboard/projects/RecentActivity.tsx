import React, { useMemo, useState } from "react";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import { IDataTableProps } from "react-data-table-component";
import dynamic from "next/dynamic";
import { RecentActivityType } from "@/types/dashboard";
import { RecentActivityColumns, RecentActivityList } from "@/data/dashboard/Projects";
import { SearchTableButton } from "@/constants";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<RecentActivityType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const RecentActivity = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = RecentActivityList.filter((item) => {
    if (!filterText) return true;
    const searchTerm = filterText.toLowerCase();
    const candidateString = JSON.stringify(item).toLowerCase();
    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex header-top justify-content-between align-content-center w-100">
        <h5>Recent Activity</h5>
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
    <Col xxl="6" className="ord-xl-8 box-ord-8 box-col-12">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0 recent-activity-table">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={RecentActivityColumns}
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

export default RecentActivity;
