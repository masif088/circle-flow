import { AnalyticsTradeList } from "@/data/dashboard/Analytics";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import React from "react";
import { TrendingDown, TrendingUp } from "react-feather";
import { Progress, Card, CardHeader, CardBody, Col, Row } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AnalyticsTreadCard = () => {
  return (
    <Col xl="6" className="ord-md-v">
      <Row>
        {AnalyticsTradeList.map((card) => (
          <Col key={card.id} sm="6">
            <Card className={`analytics-tread-card ${card.progress ? "retention-progress" : "overflow-hidden"}`}>
              <CardHeader className="card-no-border">
                <div className="header-top">
                  <div>
                    <span className="c-o-light mb-1">{card.title}</span>
                    <div className="common-align">
                      <h5 className="mb-1">{card.value}</h5>
                      <span className="common-align gap-1 justify-content-start">
                        {card.trend === "up" ? <TrendingUp className={`txt-success`} /> : <TrendingDown className={`txt-danger`} />}
                        <span className={`f-w-500 txt-${card.trend === "up" ? "success" : "danger"}`}>{card.percent}</span>
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className={`analytics-tread bg-light-${card.color}`}>
                      <SvgIcon iconId={card.icon} className={`fill-${card.color}`} />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardBody className={`${card.chartConfig ? "p-0" : ''}`}>
                {card.progress && (
                  <div className="progress">
                    <Progress bar animated className={`${card.progressClass}`} value={card.progress} />
                  </div>
                )}
                {card.chartConfig && (
                  <div className="bounce-rate-wrapper">
                    <ReactApexChart options={card.chartConfig} series={card.chartConfig.series || []} type={card.chartConfig.chart?.type as "area"} height={card.chartConfig.chart?.height || 160} />
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default AnalyticsTreadCard;
