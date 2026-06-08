import CommonDropdown from "@/components/dashboard/default/CommonDropdown";
import { ActivityChartOptions, BalanceCards } from "@/data/widgets/General";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ActivityHours = () => {
  return (
    <Col xxl="6" md="6" className="box-col-6">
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
                          <Chart
                            options={ActivityChartOptions}
                            series={ActivityChartOptions.series}
                            type="bar"
                            height={ActivityChartOptions.chart?.height}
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
                {BalanceCards.map((card, index) => (
                  <Col key={index} xl="12" md="6" sm="4">
                    <div className={`light-card balance-card ${card.className || ""}`}>
                      <div>
                        <span className="f-light">{card.title}</span>
                        <h6 className="mt-1 mb-0">{card.value}</h6>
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
