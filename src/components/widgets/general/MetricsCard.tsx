import { MetricsCardList } from "@/data/widgets/General";
import { MetricsCardType } from "@/types/widgets";
import SvgIcon from "@/utils/SvgIcon";
import CountUp from "react-countup";
import { TrendingDown, TrendingUp } from "react-feather";
import { Card, CardBody, Col } from "reactstrap";

const MetricsCard = () => {
  return (
    <>
      {MetricsCardList.map((widget: MetricsCardType) => (
        <Col key={widget.id} sm="6" xl="3" lg="6" className="box-col-3">
          <Card className="widget-1">
            <CardBody>
              <div className="widget-content">
                <div className={`widget-round ${widget.roundClass}`}>
                  <div className="bg-round">
                    <SvgIcon iconId={widget.icon} className={widget.icon == "c-invoice" ? "fill-primary" : ""} />
                    <SvgIcon className="half-circle svg-fill" iconId="halfcircle" />
                  </div>
                </div>
                <div>
                  <h4>
                    $<CountUp end={widget.value} />
                    {widget.suffix && widget.suffix}
                  </h4>
                  <span className="f-light">{widget.title}</span>
                </div>
              </div>
              <div className={`${widget.trendClass} f-w-500`}>
                {widget.trendIcon == "trending-up" ? (
                  <TrendingUp className="bookmark-search me-1" />
                ) : (
                  <TrendingDown className="bookmark-search me-1" />
                )}
                <span className={`txt-${widget.trendText.startsWith("+") ? "success" : "danger"}`}>
                  {widget.trendText}
                </span>
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default MetricsCard;
