import { SearchTableButton } from "@/constants";
import { CandidateColumns, CandidateData } from "@/data/Jobs";
import { CandidatesDataItem } from "@/types/jobs";
import dynamic from "next/dynamic";
import React, { Fragment, useMemo, useState } from "react";
import { Alignment, type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label, Row } from "reactstrap";
import Filter from "./Filter";
const DataTable = dynamic<IDataTableProps<CandidatesDataItem>>(() => import("react-data-table-component"), {
  ssr: false,
});

const Candidates = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = CandidateData.filter((item) => {
    if (!filterText) return true;

    const searchTerm = filterText.toLowerCase();

    const candidateString = JSON.stringify(item).toLowerCase();

    return candidateString.includes(searchTerm);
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
            placeholder="Search candidates..."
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
        paddingInline: "8px",
        paddingBlock: "16px",
        fontSize: "14px",
      },
    },
  };

  return (
    <Row>
      <Filter />
      <Col sm="12">
        <Card>
          <CardBody className="candidates-box px-0">
            <div className="table-responsive recent-table custom-scrollbar">
              <DataTable
                data={filteredItems}
                columns={CandidateColumns}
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
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default Candidates;
