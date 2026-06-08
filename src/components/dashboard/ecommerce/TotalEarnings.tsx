import { ImagePath } from "@/constants";
import { WidgetData } from "@/data/dashboard/ECommerce";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import CountUp from "react-countup";
import { Button, Card, CardBody, Col, Row } from "reactstrap";

const TotalEarnings = () => {
  return (
    <Col xxl="5" md="7" className="box-col-7">
      <Row>
        <Col sm="12">
          <Card className="o-hidden">
            <CardBody className="balance-widget">
              <span className="f-w-500 f-light">Total Earnings</span>
              <h4 className="mb-3 mt-1 f-w-500 mb-0 f-22">
                $
                <span className="counter">
                  <CountUp end={24515400} />
                </span>
              </h4>
              <Button
                color="primary"
                className="purchase-btn btn-hover-effect f-w-500"
                href="sales_report"
                target="_blank"
              >
                View Sales Report
              </Button>
              <div className="mobile-right-img">
                <Image
                  className="mobile-img common-img-size"
                  src={`${ImagePath}/dashboard-2/monitor.png`}
                  alt="monitor with money"
                  width={100}
                  height={100}
                  unoptimized
                />
              </div>
            </CardBody>
          </Card>
        </Col>
        {WidgetData.map((item) => (
          <Col sm="6" key={item.id}>
            <Card className="small-widget">
              <CardBody className={item.color}>
                <span className="f-light">{item.title}</span>
                <div className="d-flex align-items-end gap-1">
                  <h4>
                    {item.prefix ?? ""}
                    <span className="counter">
                      <CountUp end={item.count} />
                    </span>
                    {item.suffix ?? ""}
                  </h4>
                  <span className={`font-${item.color} f-12 f-w-500`}>
                    <i className={item.percentType === "up" ? "icon-arrow-up" : "icon-arrow-down"}></i>
                    <span>{item.percent}</span>
                  </span>
                </div>
                <div className="bg-gradient">
                  <SvgIcon iconId={item.icon} className="stroke-icon svg-fill" />
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default TotalEarnings;
