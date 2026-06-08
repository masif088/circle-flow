import React, { useMemo, useState } from "react";
import CommonDropdown from "../default/CommonDropdown";
import dynamic from "next/dynamic";
import { IDataTableProps } from "react-data-table-component";
import { SearchTableButton } from "@/constants";
import { Input, Label, Card, CardBody, Col } from "reactstrap";
import { AllCampaignsColumns, AllCampaignsItems } from "@/data/dashboard/Social";
import { AllCampaignsType } from "@/types/dashboard";
const DataTable = dynamic<IDataTableProps<AllCampaignsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const AllCampaigns = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = AllCampaignsItems.filter((item) => {
    if (!filterText) return true;
    const searchTerm = filterText.toLowerCase();
    const candidateString = JSON.stringify(item).toLowerCase();
    return candidateString.includes(searchTerm);
  });

  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="d-flex header-top justify-content-between align-content-center w-100">
        <h5 className="m-0">All Campaigns</h5>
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
        paddingInline: "5px",
        paddingBlock: "12px",
        fontSize: "14px",
      },
    },
  };
  return (
    <Col xxl="8" xl="7" className="od-xl-5 box-col-7">
      <Card className="heading-space">
        <CardBody className="pt-0 px-0 campaign-table">
          <p></p>
          <div className="recent-table table-responsive currency-table custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={AllCampaignsColumns}
              customStyles={DataCustomStyles}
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

export default AllCampaigns;
