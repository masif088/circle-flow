import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CubaTheme } from "@/constants";
import { InfoColorData } from "@/data/bonusUi/BasicCard";
import { Card, CardBody, CardFooter, Col } from "reactstrap";

const InfoColorCard = () => {
  return (
    <>
      {InfoColorData.map((data, index) => (
        <Col key={index} xl="4" sm={index !== InfoColorData.length - 1 ? "6" : undefined}>
          <Card>
            <CommonCardHeader headClass={`pb-20 ${data.headerClass}`} title={data.title} tagClass={data.headingClass} />
            <CardBody className={data.bodyClass}>
              <h5 className={`pb-2 ${data.textClass ? data.textClass : ""}`}> {data.text} </h5>
              <p className={`mb-0  ${data.textClass ? data.textClass : ""} `}>{data.span}</p>
            </CardBody>
            <CardFooter className={data.footerClass}>
              <h6 className={`"mb-0 text-end ${data.footerTextClass ? data.footerTextClass : ""}`}>{CubaTheme}</h6>
            </CardFooter>
          </Card>
        </Col>
      ))}
    </>
  );
};
export default InfoColorCard;
