import React, { useMemo, useState } from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { Input, Label, Card, CardBody, Col } from "reactstrap";
import { SearchTableButton } from "@/constants";
import { Alignment, IDataTableProps } from "react-data-table-component";
import dynamic from "next/dynamic";
import { TopNftType } from "@/types/dashboard";
import { TopNftColumn, TopNftList } from "@/data/dashboard/Nft";
const DataTable = dynamic<IDataTableProps<TopNftType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const TopNft = () => {
  const [filterText, setFilterText] = useState("");

  const filteredItems = TopNftList.filter((item) => {
    return Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase())
    );
  });
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-content-center">
        <h5>Top NFT</h5>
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
    <Col xxl="8" lg="12" md="6">
      <Card className="heading-space">
        <CardBody className="px-0 pt-0">
          <p></p>
          <div className="recent-table table-responsive nft-table custom-scrollbar">
            <DataTable
              data={filteredItems}
              columns={TopNftColumn}
              customStyles={DataCustomStyles}
              selectableRows
              selectableRowsHighlight
              responsive={true}
              persistTableHead
              pagination
              paginationPerPage={3}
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

export default TopNft;
