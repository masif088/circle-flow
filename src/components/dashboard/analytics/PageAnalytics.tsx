import { SearchTableButton } from "@/constants";
import { PageAnalyticsColumn, PageAnalyticsList } from "@/data/dashboard/Analytics";
import { PageAnalyticsType } from "@/types/dashboard";
import dynamic from "next/dynamic";
import React, { useMemo, useState } from "react";
import { Alignment, IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Input, Label } from "reactstrap";
const DataTable = dynamic<IDataTableProps<PageAnalyticsType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const PageAnalytics = () => {
  const [filterText, setFilterText] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  const filteredItems = PageAnalyticsList.filter((item) => {
    return Object.values(item).some((value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase()));
  });
  const subHeaderComponentMemo = useMemo(() => {
    return (
      <div className="w-100 header-top d-flex justify-content-between align-content-center">
        <h5>Page Analytics</h5>
        <div className="dataTables_filter d-flex align-items-center me-2">
          <div className="search-input">
            <Label className="me-2">{SearchTableButton}:</Label>
            <Input className="me-2" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)} type="search" value={filterText} />
          </div>
          <div className="card-header-right-icon">
            <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
              <DropdownToggle color="transparent" caret className="btn">
                Year
              </DropdownToggle>
              <DropdownMenu>
                <DropdownItem href="#!">Day</DropdownItem>
                <DropdownItem href="#!">Month</DropdownItem>
                <DropdownItem href="#!">Year</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
      </div>
    );
  }, [dropdownOpen, filterText]);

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
        paddingBlock: "12px",
      },
    },
  };
  return (
    <Col xl="6" className="ord-md-viii">
      <Card>
        <CardBody className="px-0 pt-0 page-analytics-table">
          <p></p>
          <div className="recent-table table-responsive custom-scrollbar">
            <DataTable data={filteredItems} columns={PageAnalyticsColumn} customStyles={DataCustomStyles} selectableRows selectableRowsHighlight responsive={true} persistTableHead pagination paginationPerPage={4} subHeader subHeaderWrap subHeaderAlign={Alignment.RIGHT} subHeaderComponent={subHeaderComponentMemo} className="custom-scrollbar main-custom-table" />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PageAnalytics;
