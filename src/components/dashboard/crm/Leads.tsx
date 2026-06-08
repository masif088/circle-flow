import { SearchTableButton } from "@/constants";
import { LeadsColumns, LeadsItems } from "@/data/dashboard/Crm";
import { LeadsType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { IDataTableProps } from "react-data-table-component";
import { Button, Card, CardBody, Col, Input, Label } from "reactstrap";
const DataTable = dynamic<IDataTableProps<LeadsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const Leads = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = LeadsItems.filter((item) => {
    if (!filterText) return true;

    const searchTerm = filterText.toLowerCase();

    const candidateString = JSON.stringify(item).toLowerCase();

    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex header-top justify-content-between align-items-center w-100">
        <h5>Leads</h5>
        <div className="dataTables_filter d-flex align-items-center">
          <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
            type="search"
            value={filterText}
            />
            </div>
          <div className="card-header-right-icon ms-2">
            <Button color="light" className="f-w-500 c-o-light">
              ViewAll
            </Button>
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
        paddingInline: "10px",
        paddingBlock: "12px",
        fontSize: "14px",
      },
    },
  };

  return (
    <Col md="6" className="order-xxl-0 order-sm-1 box-ord-1">
      <Card>
        <CardBody className="px-0 pt-0">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar lead-table">
            <DataTable
              data={filteredItems}
              columns={LeadsColumns}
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
              className="custom-scrollbar main-custom-table"
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default Leads;
