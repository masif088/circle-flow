import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { InfoColorList } from "@/data/bonusUi/DraggableCard";
import { Card, CardBody, CardFooter, Col } from "reactstrap";

const InfoColorCards = () => {
  return (
    <>
      {InfoColorList.map((data, index) => (
        <Col xxl="4" md="6" key={index}>
          <Card>
            <CommonCardHeader headClass={`pb-20 ${data.headerClass}`} title={data.title} tagClass={data.headingClass} />
            <CardBody className={data.bodyClass}>
              <h5 className={`pb-2 ${data.textClass ? data.textClass : ""}`}> {data.text} </h5>
              <p className={`mb-0  ${data.textClass ? data.textClass : ""} `}>{data.span}</p>
            </CardBody>
            <CardFooter className={data.footerClass}>
              <h6 className={`"mb-0 text-end ${data.footerTextClass ? data.footerTextClass : ""}`}>{"Cuba Theme"}</h6>
            </CardFooter>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default InfoColorCards;
