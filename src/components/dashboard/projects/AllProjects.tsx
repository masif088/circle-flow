import { Card, CardBody, Col, Input, Label } from "reactstrap";
import { useMemo, useState } from "react";
import { SearchTableButton } from "@/constants";
import dynamic from "next/dynamic";
import { IDataTableProps } from "react-data-table-component";
import { AllProjectsType } from "@/types/dashboard";
import { AllProjectsColumns, AllProjectsItems } from "@/data/dashboard/Projects";
const DataTable = dynamic<IDataTableProps<AllProjectsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const AllProjects = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = AllProjectsItems.filter((item) => {
    if (!filterText) return true;

    const searchTerm = filterText.toLowerCase();

    const candidateString = JSON.stringify(item).toLowerCase();

    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex header-top justify-content-between align-items-center w-100">
        <h5>All Projects</h5>
        <div className="dataTables_filter d-flex align-items-center">
          <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            value={filterText}
            />
            </div>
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
        paddingInline: "0px",
        paddingBlock: "12px",
        fontSize: "14px",
      },
    },
  };

  return (
    <Col xxl="7" className="box-col-12">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0 all-project-table">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={AllProjectsColumns}
              customStyles={DataCustomStyles}
              selectableRows
              selectableRowsHighlight
              responsive={true}
              persistTableHead
              pagination
              paginationPerPage={5}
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
export default AllProjects;
