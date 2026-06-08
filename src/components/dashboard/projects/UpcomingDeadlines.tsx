import React from "react";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import { IDataTableProps } from "react-data-table-component";
import dynamic from "next/dynamic";
import { UpcomingDeadlinesType } from "@/types/dashboard";
import { UpcomingDeadlinesColumns, UpcomingDeadlinesList } from "@/data/dashboard/Projects";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<UpcomingDeadlinesType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const UpcomingDeadlines = () => {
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
    <Col xxl="4" md="7" className="ord-xl-6 box-ord-6 box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Upcoming Deadlines</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 upcoming-datatable">
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable
              data={UpcomingDeadlinesList}
              columns={UpcomingDeadlinesColumns}
              customStyles={DataCustomStyles}
              selectableRows
              selectableRowsHighlight
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              paginationPerPage={5}
              responsive={true}
              persistTableHead
              pagination
              className="custom-scrollbar main-custom-table"
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default UpcomingDeadlines;
