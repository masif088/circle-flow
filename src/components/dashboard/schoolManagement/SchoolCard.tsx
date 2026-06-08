import { ImagePath } from "@/constants";
import { SchoolCards } from "@/data/dashboard/SchoolManagement";
import Image from "next/image";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col } from "reactstrap";

const SchoolCard = () => {
  return (
    <>
      {SchoolCards.map((card) => (
        <Col sm="4" key={card.id}>
          <Card className="widget-hover overflow-hidden">
            <CardHeader className="card-no-border pb-2">
              <h5>{card.title}</h5>
            </CardHeader>
            <CardBody className="pt-0 count-student">
              <div className="school-wrapper">
                <div className="school-header">
                  <h4 className={`${card.textColor} counter`}>
                    <CountUp end={card.value} />
                  </h4>
                  <div className="d-flex gap-1 align-items-center flex-wrap pt-xxl-0 pt-2">
                    <i className={`icon-arrow-${card.trendIcon} f-light`}></i>
                    <span className="f-w-500 f-light">{card.trend}</span>
                  </div>
                </div>
                <div className="school-body">
                  <Image src={`${ImagePath}/${card.icon}`} alt={card.title} width={100} height={100} unoptimized />
                  <div className="right-line">
                    <Image src={`${ImagePath}/${card.lineImage}`} alt="line" width={100} height={100} unoptimized />
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default SchoolCard;
