import { SearchTableButton } from "@/constants";
import { Columns, SubscribedUserData } from "@/data/SubscribedUser";
import { SubscribedUserTableDataColumnType } from "@/types/subscribedUser";
import dynamic from "next/dynamic";
import React, { Fragment, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Container, Input, Label, Row } from "reactstrap";
import CopyTableData from "./CopyTableData";
import ExportCSV from "./ExportCSV";
import ExportExcel from "./ExportExcel";
import ExportPDF from "./ExportPDF";
import PrintTable from "./PrintTable";
const DataTable = dynamic<IDataTableProps<SubscribedUserTableDataColumnType>>(
  () => import("react-data-table-component"),
  {
    ssr: false,
  }
);

const SubscribedUser = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = SubscribedUserData.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <Fragment>
        <div className="dataTables_filter d-flex align-items-center my-2">
          <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            placeholder="Search here.."
            value={filterText}
            />
            </div>
        </div>
        <div className="dt-layout-cell dt-start ms-3">
          <div className="dt-buttons btn-group">
            <CopyTableData data={filteredItems} columns={Columns} />
            <ExportCSV data={filteredItems} columns={Columns} filename="subscribers" />
            <ExportExcel data={filteredItems} columns={Columns} filename="subscribers" />
            <ExportPDF data={filteredItems} columns={Columns} filename="subscribers" />
            <PrintTable data={filteredItems} columns={Columns} />
          </div>
        </div>
      </Fragment>
    );
  }, [filterText, filteredItems]);

  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
      },
    },
  };

  return (
    <Container fluid className="subscribed-user">
      <Row>
        <Col sm="12">
          <Card>
            <CardHeader className="card-no-border pt-4 pb-0">
              <div className="header-top">
                <h5>Newsletter Subscribed</h5>
              </div>
            </CardHeader>
            <CardBody className="px-0 pt-0">
              <div className="api-management">
                <div className="recent-table table-responsive custom-scrollbar">
                  <DataTable
                    data={filteredItems}
                    columns={Columns}
                    customStyles={DataCustomStyles}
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
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SubscribedUser;
