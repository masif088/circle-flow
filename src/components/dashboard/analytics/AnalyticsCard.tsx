import { ImagePath } from "@/constants";
import { AnalyticsList } from "@/data/dashboard/Analytics";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Button, Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AnalyticsCard = () => {
  return (
    <>
      <Col xl="6" className="ord-md-iii">
        <Card className="mb-3 o-hidden">
          <CardBody className="analytics-widget">
            <Row className="g-md-4 g-2">
              <Col sm="3">
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/dashboard-10/1.svg`}
                  alt="Analytics Chart"
                  width={100}
                  height={100}
                  unoptimized
                />
              </Col>
              <Col sm="9">
                <h5 className="card-title">Website Analytics Process & Management </h5>
                <p className="card-text c-o-light">
                  Website analytics is the process of analyzing and interpreting data related to website traffic, user
                  behavior, and engagement to optimize.
                </p>
                <Button color="primary" className="purchase-btn btn-hover-effect f-w-500" href="pricing">
                  Upgrade Plan
                </Button>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Col>
      <Col xl="6" className="ord-md-iv">
        <Row>
          {AnalyticsList.map((item, index) => (
            <Col sm="6" key={index}>
              <Card className="overflow-hidden analytics-tread-card">
                <CardHeader className="card-no-border">
                  <div className="header-top">
                    <div>
                      <span className="c-o-light mb-1">{item.title}</span>
                      <div className="common-align">
                        <h5 className="mb-1">{item.value}</h5>
                        <span className="common-align gap-1 justify-content-start">
                          <i className={`txt-${item.changeColor}`} data-feather={`trending-${item.changeType}`}></i>
                          <span className={`txt-${item.changeColor} f-w-500`}>{item.change}</span>
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className={`analytics-tread ${item.iconBg}`}>
                        <SvgIcon iconId={item.iconId} className={`fill-${item.changeColor}`} />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardBody className="p-0">
                  <Chart
                    options={item.chartConfig}
                    series={item.chartConfig.series}
                    type={item.chartConfig.chart?.type as any}
                    height={90}
                  />
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </Col>
    </>
  );
};

export default AnalyticsCard;
