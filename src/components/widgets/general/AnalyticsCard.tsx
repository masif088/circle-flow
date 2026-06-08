import { AnalyticsList } from "@/data/dashboard/Analytics";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import { TrendingDown, TrendingUp } from "react-feather";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AnalyticsCard = () => {
  return (
    <Col xxl="6" className="box-col-12">
      <Row className="user-tread-cards">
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
                        {item.changeType == "up" ? (
                          <TrendingUp className={`txt-${item.changeColor}`} />
                        ) : (
                          <TrendingDown className={`txt-${item.changeColor}`} />
                        )}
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
                <div
                  className={`${item.iconId == "analytics-user" ? "user-analytics-wrapper" : "analytics-view-wrapper"}`}
                >
                  <Chart
                    options={item.chartConfig}
                    series={item.chartConfig.series}
                    type={item.chartConfig.chart?.type}
                    height={item.chartConfig.chart?.height}
                    width="100%"
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default AnalyticsCard;
