import CommonDropdown from "@/components/dashboard/default/CommonDropdown";
import { CompareCardList } from "@/data/widgets/General";
import SvgIcon from "@/utils/SvgIcon";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col, Progress, Row } from "reactstrap";

const CompareCard = () => {
  return (
    <Col xxl="6" className="box-col-12">
      <Row>
        {CompareCardList.map((card) => (
          <Col key={card.id} md="4" className={card.id === 3 ? "col-12" : "col-sm-6"}>
            <Card className="compare-order">
              <CardHeader className="card-no-border">
                <div className="header-top">
                  <div className={`compare-icon ${card.shadowClass}`}>
                    <SvgIcon iconId={card.iconId} className={`fill-${card.colorClass}`} />
                  </div>
                  <CommonDropdown />
                </div>
              </CardHeader>
              <CardBody className="pt-0">
                <span className="f-w-500 c-o-light">{card.title}</span>
                <h4 className="mb-2">
                  $
                  <span className="counter">
                    <CountUp end={card.value} />
                  </span>
                </h4>
                <div className="progress">
                  <Progress bar color={card.colorClass} value={card.progress} />
                </div>
                <span className="user-growth f-12 f-w-500">
                  <i
                    className={`icon-arrow-${card.growthType} ${
                      card.growthType === "up" ? "txt-success" : "txt-danger"
                    }`}
                  ></i>
                  <span className={card.growthType === "up" ? "txt-success" : "txt-danger"}>{card.growth}</span>
                </span>
                <span className="user-text">last month</span>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default CompareCard;
