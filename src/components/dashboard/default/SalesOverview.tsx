import { Href } from "@/constants";
import { SalesOverviewData } from "@/data/dashboard/Default";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Row,
  UncontrolledDropdown,
} from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SalesOverview = () => {
  return (
    <Col xxl="5" lg="6" className="box-col-6 ord-xl-2 ord-md-3 box-ord-2">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Sales Statistical Overview</h5>
            <div className="card-header-right-icon">
              <UncontrolledDropdown className="custom-dropdown">
                <DropdownToggle caret color="light" className="btn">
                  Year
                </DropdownToggle>
                <DropdownMenu>
                  <DropdownItem href={Href}>Day</DropdownItem>
                  <DropdownItem href={Href}>Month</DropdownItem>
                  <DropdownItem href={Href}>Year</DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <Row className="m-0 overall-card">
            <Col xs="12" className="p-0">
              <div className="chart-right">
                <Row>
                  <Col xl="12">
                    <CardBody className="p-0 statistical-card">
                      <ul className="d-flex m-b-15">
                        <li>
                          <h5 className="counter">
                            <CountUp end={19891} />
                          </h5>
                          <span className="f-light">Total Cost</span>
                        </li>
                        <li>
                          <h5>
                            $
                            <span className="counter">
                              <CountUp end={849058} />
                            </span>
                          </h5>
                          <span className="f-light">Total Revenue</span>
                        </li>
                      </ul>
                      <div className="current-sale-container">
                        <div id="chart-currently">
                          <Chart
                            options={SalesOverviewData}
                            series={SalesOverviewData.series}
                            type="bar"
                            height={312}
                          />
                        </div>
                      </div>
                    </CardBody>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SalesOverview;
