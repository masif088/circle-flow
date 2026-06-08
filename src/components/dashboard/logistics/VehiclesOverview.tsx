import { SearchTableButton } from "@/constants";
import { VehiclesOverviewColumns, VehiclesOverviewItems } from "@/data/dashboard/Logistics";
import { VehiclesOverviewType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const DataTable = dynamic<IDataTableProps<VehiclesOverviewType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const VehiclesOverview = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = VehiclesOverviewItems.filter((item) => {
    if (!filterText) return true;
    const searchTerm = filterText.toLowerCase();
    const candidateString = JSON.stringify(item).toLowerCase();
    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex header-top justify-content-between align-items-center w-100">
        <h5>Vehicles Overview</h5>
        <div className="dataTables_filter d-flex align-items-center">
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
        paddingInline: "0px",
        paddingBlock: "12px",
        fontSize: "14px",
      },
    },
  };

  return (
    <Col xl="7" lg="6">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0 vehicle-table">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={VehiclesOverviewColumns}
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
export default VehiclesOverview;
