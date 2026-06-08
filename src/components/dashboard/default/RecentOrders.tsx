import { SearchTableButton } from "@/constants";
import { RecentOrdersColumns, RecentOrdersItems } from "@/data/dashboard/Default";
import { RecentOrdersType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonDropdown from "./CommonDropdown";
const DataTable = dynamic<IDataTableProps<RecentOrdersType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const RecentOrders = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = RecentOrdersItems.filter((item) => {
    if (!filterText) return true;

    const searchTerm = filterText.toLowerCase();

    const candidateString = JSON.stringify(item).toLowerCase();

    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="header-top d-flex justify-content-between align-content-center w-100">
        <h5>Recent Orders</h5>
        <div className="dataTables_filter d-flex align-items-center">
          <div className="search-input">

          <Label className="me-2">{SearchTableButton}:</Label>
          <Input onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)} type="search" value={filterText} />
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
    <Col xxl="7" lg="8" className="ord-xl-6 ord-md-6 box-ord-6 box-col-8e">
      <Card>
        <CardBody className="px-0 pt-0 common-option">
          <p></p>
          <div className="recent-table table-responsive currency-table recent-order-table custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={RecentOrdersColumns}
              customStyles={DataCustomStyles}
              selectableRows
              selectableRowsHighlight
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
export default RecentOrders;
