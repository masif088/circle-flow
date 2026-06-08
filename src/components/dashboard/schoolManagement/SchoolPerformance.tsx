import { Href } from "@/constants";
import { SchoolOptions } from "@/data/dashboard/SchoolManagement";
import dynamic from "next/dynamic";
import React from "react";
import { Card, CardBody, CardHeader, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SchoolPerformance = () => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xxl="8" md="7">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>School Performance</h5>
            <div className="card-header-right-icon">
              <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                <DropdownToggle caret color="light-primary" className="btn" id="viewButton">
                  Today
                </DropdownToggle>
                <DropdownMenu end>
                  <DropdownItem href={Href}>This Month</DropdownItem>
                  <DropdownItem href={Href}>Previous Month</DropdownItem>
                  <DropdownItem href={Href}>Last 3 Months</DropdownItem>
                  <DropdownItem href={Href}>Last 6 Months</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="school-performance-wrap">
            <div>
              <Chart options={SchoolOptions} series={SchoolOptions.series} type="line" height={220} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SchoolPerformance;
