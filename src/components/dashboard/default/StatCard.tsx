import { DashboardStat } from "@/types/dashboard";
import SvgIcon from "@/utils/SvgIcon";
import CountUp from "react-countup";
import { TrendingDown, TrendingUp } from "react-feather";
import { Card, CardBody, Col, Row } from "reactstrap";

const StatCard = ({ data }: { data: DashboardStat[] }) => {
  return (
    <Col xxl="auto" xl="3" sm="6" className="box-col-3">
      {data.map((stat) => (
        <Row key={stat.id}>
          <Col xs="12">
            <Card className="widget-1">
              <CardBody>
                <div className="widget-content">
                  <div className={`widget-round ${stat.color}`}>
                    <div className="bg-round">
                      <SvgIcon iconId={stat.icon} className={`${stat.color} ${stat.innerIcon ? stat.innerIcon : ""}`} />
                      <SvgIcon iconId="halfcircle" className="half-circle svg-fill" />
                    </div>
                  </div>
                  <div>
                    <h4>
                      {stat.unit === "$" && "$"}
                      <span className="counter">
                        <CountUp end={stat.value} />
                      </span>
                      {stat.unit && stat.unit !== "$" && stat.unit}
                    </h4>
                    <span className="f-light">{stat.label}</span>
                  </div>
                </div>

                <div className={`f-w-500 ${stat.changeType === "up" ? "font-success" : "font-danger"}`}>
                  {stat.changeType === "up" ? <TrendingUp className="bookmark-search me-1" /> : <TrendingDown className="bookmark-search me-1" />}
                  <span className={stat.changeType === "up" ? "txt-success" : "txt-danger"}>{stat.change}</span>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      ))}
    </Col>
  );
};

export default StatCard;
