import { StatsData } from "@/data/ecommerce/Seller";
import SvgIcon from "@/utils/SvgIcon";
import CountUp from "react-countup";
import { Card, CardBody, Col, Row } from "reactstrap";

const SellerDetailsOverview = () => {
  return (
    <Col xs="12" className="ord-xxl-2 box-ord-2">
      <Row>
        {StatsData.map(({ id, title, value, prefix, bg, iconClass, icon }) => (
          <Col xxl="3" sm="6" key={id}>
            <Card className="widget-11 widget-hover">
              <CardBody>
                <div className="common-align justify-content-start">
                  <div className={`analytics-tread ${bg}`}>
                    <SvgIcon iconId={icon} className={iconClass} />
                  </div>
                  <div>
                    <span className="c-o-light">{title}</span>
                    <h4>
                      {prefix ?? ""}
                      <span className="counter">
                        <CountUp end={value} />
                      </span>
                    </h4>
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

export default SellerDetailsOverview;
