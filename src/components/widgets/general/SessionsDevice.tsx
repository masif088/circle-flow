import { Href } from "@/constants";
import { ProgressList, SessionOption } from "@/data/widgets/General";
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
    <Col xl="5" md="6" className="box-col-5">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Sessions by Device</h5>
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
        <CardBody className="main-session-devices pt-0">
          <Row className="justify-content-center align-items-center gap-sm-0 gap-4">
            <Col sm="6">
              <div className="common-align">
                {ProgressList.map((item) => (
                  <div key={item.id}>
                    <div className="common-space">
                      <p>{item.label}</p>
                      <span>{item.value}</span>
                    </div>
                    <div className="progress">
                      <Progress bar color={item.colorClass} value={item.percentage} />
                    </div>
                  </div>
                ))}
              </div>
            </Col>
            <Col sm="6">
              <div>
                <Chart options={SessionOption} series={SessionOption.series} type="donut" height={240} />
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SessionsDevice;
