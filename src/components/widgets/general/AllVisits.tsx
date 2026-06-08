import { Href } from "@/constants";
import { AllVisitsOption } from "@/data/widgets/General";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Card, CardBody, CardHeader, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AllVisits = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xxl="6" md="6" className="ord-md-i box-col-6">
      <Card className="visits-wrapper">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>All Visits</h5>
            <div className="card-header-right-icon">
              <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                <DropdownToggle color="light-primary" caret className="btn">
                  Year
                </DropdownToggle>
                <DropdownMenu>
                  <DropdownItem href={Href}>Day</DropdownItem>
                  <DropdownItem href={Href}>Month</DropdownItem>
                  <DropdownItem href={Href}>Year</DropdownItem>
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
              <Chart
                options={AllVisitsOption}
                series={AllVisitsOption.series}
                type="line"
                height={AllVisitsOption.chart?.height || 222}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AllVisits;
