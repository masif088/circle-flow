import { SearchTableButton } from "@/constants";
import { BudgetDetailsColumns, BudgetDetailsData } from "@/data/Projects";
import { BudgetDetailsDataType } from "@/types/projects";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { IDataTableProps } from "react-data-table-component";
import { Card, CardBody, CardHeader, Col, Input, Label } from "reactstrap";
const DataTable = dynamic<IDataTableProps<BudgetDetailsDataType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const BudgetDetails = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = BudgetDetailsData.filter((item) => {
    if (!filterText) return true;

    const searchTerm = filterText.toLowerCase();

    const candidateString = JSON.stringify(item).toLowerCase();

    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="dataTables_filter d-flex align-items-center">
        <div className="search-input">

        <Label className="me-2">{SearchTableButton}:</Label>
        <Input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
          type="search"
          placeholder="Search.."
          value={filterText}
          />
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
        paddingBlock: "16px",
        fontSize: "14px",
      },
    },
  };
  return (
    <Col xxl="8" xl="12" lg="8" className="box-col-12">
      <Card>
        <CardHeader className="card-no-border">
          <div className="common-space">
            <div className="left-header-content">
              <h5>Budget Details</h5>
            </div>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0">
          <div className="recent-table table-responsive custom-scrollbar overall-budget">
            <DataTable
              data={filteredItems}
              columns={BudgetDetailsColumns}
              customStyles={DataCustomStyles}
              responsive={true}
              persistTableHead
              pagination
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              paginationPerPage={4}
              subHeader
              subHeaderWrap
              subHeaderComponent={subHeaderComponentMemo}
              className="custom-scrollbar"
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default BudgetDetails;
