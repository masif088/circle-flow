import { AllVisitsOption } from "@/data/dashboard/Analytics";
import dynamic from "next/dynamic";
import React from "react";
import { Card, CardBody, CardHeader, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AllVisits = () => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xxl="5" xl="4" md="6" className="ord-md-i box-col-4">
      <Card className="visits-wrapper">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>All Visits</h5>
            <div className="card-header-right-icon">
              <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                <DropdownToggle color="light-primar" caret className="btn">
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
        </CardHeader>
        <CardBody className="pt-0">
          <div className="common-flex">
            <h6>3.2%</h6>
            <div className="d-flex">
              <p>
                ( <span className="txt-success f-w-500 me-1">+6.7%</span>vs last week)
              </p>
            </div>
          </div>
          <div className="common-m-chart">
            <div>
              <Chart options={AllVisitsOption} series={AllVisitsOption.series} type="line" height={222} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AllVisits;
