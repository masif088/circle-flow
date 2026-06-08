import { PipelineOption, RevenueOption } from "@/data/dashboard/Crm";
import dynamic from "next/dynamic";
import { Button, Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const RevenuePipeline = () => {
  return (
    <Col md="6">
      <Row>
        <Col md="12" sm="6">
          <Card className="schedule-card">
            <CardHeader className="card-no-border">
              <div className="header-top">
                <div>
                  <h5 className="m-0">Revenue Growth</h5>
                  <span className="f-w-500 c-o-light">Today Revenue</span>
                </div>
                <div className="card-header-right-icon">
                  <Button color="light" className="f-w-500 c-o-light" href="seller_details">
                    View As
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <div className="revenue-chart-container">
                <div>
                  <Chart options={RevenueOption} series={RevenueOption.series} type="line" height={120} />
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
        <Col md="12" sm="6">
          <Card>
            <CardHeader className="card-no-border">
              <div className="header-top">
                <h5>Pipeline Breakdown</h5>
                <CommonDropdown />
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <div className="pipeline-data">
                <div className="common-flex d-grid">
                  <div className="common-flex">
                    <div className="dotted-primary"></div>
                    <span>Lead: $115k</span>
                  </div>
                  <div className="common-flex">
                    <div className="dotted-warning"></div>
                    <span>Proposal: $90k</span>
                  </div>
                  <div className="common-flex">
                    <div className="dotted-success"></div>
                    <span>Negotiation: $47k</span>
                  </div>
                </div>
                <div className="pipeline-chart-container">
                  <div>
                    <Chart
                      options={PipelineOption}
                      series={PipelineOption.series}
                      type="donut"
                      height={158}
                      width={140}
                    />
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Col>
  );
};

export default RevenuePipeline;
