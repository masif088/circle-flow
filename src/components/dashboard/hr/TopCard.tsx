import { TopCardList } from "@/data/dashboard/Hr";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import CountUp from "react-countup";
import { Card, CardBody, Col } from "reactstrap";

const TopCard = () => {
  return (
    <>
      {TopCardList.map((widget) => (
        <Col sm="6" key={widget.title} xl="3" className="col-hr-6">
          <Card className="widget-11 widget-hover">
            <CardBody>
              <div className="common-align justify-content-start">
                <div className={`analytics-tread ${widget.bgClass}`}>
                  <SvgIcon iconId={widget.icon} className={widget.fillClass} />
                </div>
                <div>
                  <span className="c-o-light">{widget.title}</span>
                  <h4 className="counter">
                    <CountUp end={widget.count} />
                  </h4>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default TopCard;
