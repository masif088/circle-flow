import { ActivityHoursOption, StatsData } from "@/data/dashboard/Onlinecourse";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ActivityHours = () => {
  return (
    <Col xxl="4" xl="7" md="6" className="col-ed-7 box-col-7">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Activity Hours</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <Row className="m-0 overall-card">
            <Col xl="8">
              <div className="chart-right">
                <Row>
                  <Col xl="12">
                    <CardBody className="p-0">
                      <div className="activity-wrap">
                        <div>
                          <ReactApexChart
                            options={ActivityHoursOption}
                            series={ActivityHoursOption.series}
                            type="bar"
                            height={310}
                          />
                        </div>
                      </div>
                    </CardBody>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col xl="4" className="p-0">
              <Row className="g-sm-3 g-2 mt-0">
                {StatsData.map((item, index) => (
                  <Col xl="12" md="6" sm="4" key={index}>
                    <div className={`light-card balance-card ${item.className || ""}`}>
                      <div>
                        <span className="f-light">{item.label}</span>
                        <h6 className="mt-1 mb-0">{item.value}</h6>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ActivityHours;
