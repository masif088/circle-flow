import { ImagePath } from "@/constants";
import { CrmCardsList } from "@/data/dashboard/Crm";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import CountUp from "react-countup";
import { Button, Card, CardBody, CardHeader, Col, Progress, Row } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
import TotalSales from "./TotalSales";

const CrmCards = () => {
  return (
    <Col xxl="6" className="box-col-12">
      <Row>
        {CrmCardsList.map((card) => (
          <Col key={card.id} md="4" sm="6">
            <Card className="compare-order">
              <CardHeader className="card-no-border">
                <div className="header-top">
                  <div className={`compare-icon ${card.shadow}`}>
                    <SvgIcon iconId="crm-user" className={card.fill} />
                  </div>
                  <CommonDropdown />
                </div>
              </CardHeader>
              <CardBody className="pt-0">
                <span className="f-w-500 c-o-light">{card.label}</span>
                <h4 className="mb-2">
                  $
                  <span className="counter">
                    <CountUp end={card.amount} />
                  </span>
                </h4>
                <div className="progress">
                  <Progress bar value={58} className={`${card.progress}`}></Progress>
                </div>
                <span className="user-growth f-12 f-w-500">
                  <i className={`${card.growthIcon} ${card.growthClass}`}></i>
                  <span className={card.growthClass}>{card.growthText}</span>
                </span>
                <span className="user-text">last month</span>
              </CardBody>
            </Card>
          </Col>
        ))}
        <TotalSales />
        <Col md="6">
          <Card className="o-hidden crm-card">
            <CardBody>
              <h4 className="mb-3 mt-1 f-w-500 mb-0">Customer Connections</h4>
              <p>Improved customer relationship management.</p>
              <Button color="white" className="f-w-500" href="pricing">
                Upgrade Plan
              </Button>
            </CardBody>
            <Image
              className="crm-img"
              src={`${ImagePath}/dashboard-9/widget.svg`}
              alt="search image"
              width={200}
              height={200}
              unoptimized
            />
          </Card>
        </Col>
      </Row>
    </Col>
  );
};

export default CrmCards;
