import { Href } from "@/constants";
import { TotalStudentOption } from "@/data/dashboard/SchoolManagement";
import dynamic from "next/dynamic";
import React from "react";
import { Card, CardBody, CardHeader, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Students = () => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xl="3" sm="5" className="order-xl-0 order-sm-1">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top student-header">
            <h5>Students</h5>
            <div className="card-header-right-icon">
              <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                <DropdownToggle color="transparent" caret className="btn">
                  Class 9
                </DropdownToggle>
                <DropdownMenu>
                  <DropdownItem href={Href}>Class 10</DropdownItem>
                  <DropdownItem href={Href}>Class 11</DropdownItem>
                  <DropdownItem href={Href}>Class 12</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <div className="std-className-chart">
            <div>
              <ReactApexChart
                options={TotalStudentOption}
                series={TotalStudentOption.series}
                type="donut"
                height={320}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Students;
