import { AnalyticsList } from "@/data/dashboard/Social";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AnalyticsCards = () => {
  return (
    <Col xxl="4" xl="5" className="od-xl-6 box-col-5">
      <Row className="social-clicks">
        {AnalyticsList.map((item, index) => (
          <Col sm="6" key={index}>
            <Card className="overflow-hidden analytics-tread-card widget-hover">
              <CardHeader className="card-no-border">
                <div className="header-top">
                  <h2 className="mb-1">
                    <span className="counter">
                      <CountUp end={item.percentage} />
                    </span>
                    %
                  </h2>
                  <div className="card-header-right-icon">
                    <CommonDropdown />
                  </div>
                </div>

                <div className="common-align justify-content-start">
                  <span className="me-1">{item.title}</span>
                  <span className="common-align gap-1 justify-content-start">
                    <i
                      className={`fw-bold i ${
                        item.isPositive ? "txt-success icon-arrow-up" : "txt-danger icon-arrow-down"
                      }`}
                    ></i>
                    <span className={`f-w-500 f-12 ${item.isPositive ? "txt-success" : "txt-danger"}`}>
                      {item.change}
                    </span>
                  </span>
                </div>
              </CardHeader>
              <CardBody className="pt-0 px-0">
                <div className="photo-click-wrapper">
                  <div>
                    <Chart options={item.options} series={item.series} type="area" height={120} />
                  </div>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default AnalyticsCards;
