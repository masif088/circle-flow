import React, { useMemo, useState } from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { Input, Label, Card, CardBody, Col } from "reactstrap";
import { SearchTableButton } from "@/constants";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { TopMentorsColumn, TopMentorsList } from "@/data/dashboard/Onlinecourse";
import dynamic from "next/dynamic";
import { TopMentorsType } from "@/types/dashboard";
const DataTable = dynamic<IDataTableProps<TopMentorsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const TopMentors = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = TopMentorsList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-items-center">
        <h5>Top Mentors</h5>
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
        paddingInline: "12px",
        paddingBlock: "10px",
      },
    },
  };
  return (
    <Col md="6">
      <Card>
        <CardBody className="px-0 pt-0 t-top-mentor">
          <p></p>
          <div className="table-responsive custom-scrollbar recent-table">
            <DataTable
              data={filteredItems}
              columns={TopMentorsColumn}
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

export default TopMentors;
