import { SearchTableButton } from "@/constants";
import { LeaveRequestColumn, LeaveRequestList } from "@/data/dashboard/Hr";
import { LeaveRequestType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
const DataTable = dynamic<IDataTableProps<LeaveRequestType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const LeaveRequest = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = LeaveRequestList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-items-center">
        <h5>Leave Request</h5>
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
        padding: "15px",
        color: "#757589",
      },
    },
  };

  return (
    <Col xxl="12" md="6" className="box-col-6">
      <Card>
        <CardBody className="px-0 pt-0">
          <div className="table-responsive recent-table leave-request-table custom-scrollbar">
            <p></p>
            <DataTable
              data={filteredItems}
              columns={LeaveRequestColumn}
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

export default LeaveRequest;
