import React, { useMemo, useState } from "react";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import { SearchTableButton } from "@/constants";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import dynamic from "next/dynamic";
import { AttOverviewType } from "@/types/dashboard";
import { AttOverviewColumn, AttOverviews } from "@/data/dashboard/Hr";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<AttOverviewType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const AttendanceOverview = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = AttOverviews.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-items-center">
        <h5>Attendance Overview</h5>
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
        padding: "11px",
      },
    },
  };

  return (
    <Col xxl="8" md="6" className="box-col-6">
      <Card>
        <CardBody className="px-0 pt-0">
          <div className="recent-table table-responsive custom-scrollbar attendance-table">
            <p></p>
            <DataTable
              data={filteredItems}
              columns={AttOverviewColumn}
              customStyles={DataCustomStyles}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              paginationPerPage={4}
              responsive={true}
              persistTableHead
              pagination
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

export default AttendanceOverview;
