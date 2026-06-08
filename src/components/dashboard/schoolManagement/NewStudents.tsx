import { SearchTableButton } from "@/constants";
import { NewStudentsColumn, NewStudentsList } from "@/data/dashboard/SchoolManagement";
import { NewStudentsType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<NewStudentsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const NewStudents = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = NewStudentsList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-content-center">
        <h5>New Enrolled Students</h5>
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
        paddingInline: "8px",
        paddingBlock: "10px",
      },
    },
  };
  return (
    <Col xl="5" xs="12" className="order-xl-0 order-sm-3">
      <Card>
        <CardBody className="px-0 pt-0 new-enroll-student">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={NewStudentsColumn}
              customStyles={DataCustomStyles}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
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

export default NewStudents;
