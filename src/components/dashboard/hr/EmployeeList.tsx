import { SearchTableButton } from "@/constants";
import { EmployeeListColumn, EmployeeLists } from "@/data/dashboard/Hr";
import { EmployeeListType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useCallback, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<EmployeeListType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const EmployeeList = () => {
  const [filterText, setFilterText] = useState("");
  const [tableData, setTableData] = useState<EmployeeListType[]>(EmployeeLists);

  const handleDelete = useCallback((apiKeyToDelete: number) => {
    setTableData((prevData) => prevData.filter((item) => item.id !== apiKeyToDelete));
  }, []);

  const filteredItems = tableData.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-items-center">
        <h5>Employee List</h5>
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
        color: "#757589",
      },
    },
  };

  return (
    <Col xxl="12" md="6" className="box-col-6">
      <Card>
        <CardBody className="px-0 pt-0 seller-table">
          <div className="recent-table table-responsive custom-scrollbar employee-list-table">
            <p></p>
            <DataTable
              data={filteredItems}
              columns={EmployeeListColumn(handleDelete)}
              customStyles={DataCustomStyles}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              paginationPerPage={5}
              selectableRows
              selectableRowsHighlight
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

export default EmployeeList;
