import { LogisticsCardList } from "@/data/dashboard/Logistics";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
import { TrendingDown, TrendingUp } from "react-feather";
import { Card, CardBody, Col, Progress } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const LogisticsCard = () => {
  return (
    <>
      {LogisticsCardList.map((widget) => (
        <Col key={widget.id} xl="3" sm="6">
          <Card className="widget-13 widget-hover">
            <CardBody>
              <div>
                <div className="stat-content">
                  <div className={`stat-square bg-light-${widget.color}`}>
                    <SvgIcon iconId={widget.icon} className={`fill-${widget.color}`} />
                  </div>
                  <div>
                    <p className="c-o-light mb-1">{widget.title}</p>
                    <h4>
                      <CountUp end={widget.count} />
                      {widget.postFix && widget.postFix}
                    </h4>
                  </div>
                </div>
              </div>
              <div className="common-space">
                <div className={`common-align ${widget.changeColor}`}>
                  {widget.changeType == "up" ? <TrendingUp className="me-1" /> : <TrendingDown className="me-1" />}
                  <span>{widget.change}</span>
                </div>
                {widget.chartData ? (
                  <div className={`common-stat-option`}>
                    <Chart
                      options={widget.chartData}
                      series={widget.chartData.series}
                      type={widget.chartData.chart?.type as any}
                      height={widget.chartData.chart?.height || 100}
                      width="80%"
                    />
                  </div>
                ) : (
                  <div className="progress">
                    <Progress bar striped animated color="secondary" value={75} />
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default LogisticsCard;
