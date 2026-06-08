import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/CreativeCard";
import { Col } from "reactstrap";

const BorderLeft = () => {
  return (
    <Col md="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.BorderLeft} className="common-hover">
        <p>
          You can design your creative card by taking only the <strong>border-l-primary </strong> class. If you want to
          use other colors like this: <strong>border-l-*</strong>
          <br />
          <strong>Visit Us: </strong> 2600 Hollywood Blvd,Florida, United States- 33020
          <br />
          <strong>Mail Us:</strong>contact@us@gmail.com
          <br />
          <strong>Contact Number: </strong>(954) 357-7760
        </p>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderLeft;
