import { Href } from "@/constants";
import { SessionChart } from "@/data/dashboard/Analytics";
import dynamic from "next/dynamic";
import { useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Progress,
  Row,
} from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SessionsDevice = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xl="5" md="6" className="ord-md-x box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Sessions by Device</h5>
            <div className="card-header-right-icon">
              <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                <DropdownToggle color="light" caret className="btn">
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
        <CardBody className="main-session-devices pt-0">
          <Row className="justify-content-center align-items-center gap-sm-0 gap-4">
            <Col sm="6" className="box-col-none">
              <div className="common-align">
                <div>
                  <div className="common-space">
                    <p>Desktop</p>
                    <span>5,250 / 80%</span>
                  </div>
                  <div className="progress">
                    <Progress bar color="primary" value={80} />
                  </div>
                </div>
                <div>
                  <div className="common-space">
                    <p>Mobile</p>
                    <span>260 / 35%</span>
                  </div>
                  <div className="progress">
                    <Progress bar color="success" value={35} />
                  </div>
                </div>
                <div>
                  <div className="common-space">
                    <p>Tablet</p>
                    <span>2,158 / 50%</span>
                  </div>
                  <div className="progress">
                    <Progress bar color="warning" value={50} />
                  </div>
                </div>
              </div>
            </Col>
            <Col sm="6" className="box-col-12">
              <div>
                <Chart options={SessionChart} series={SessionChart.series} type="donut" height={250} />
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SessionsDevice;
