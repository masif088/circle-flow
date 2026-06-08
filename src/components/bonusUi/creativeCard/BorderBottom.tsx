import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/CreativeCard";
import { Col } from "reactstrap";

const BorderBottom = () => {
  return (
    <Col md="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.BorderBottom} className="common-hover">
        <p>
          By using the border-color, we can give the border in the background direction in a creative way. You can
          design your creative card by taking only the <b>border-b-info</b> class. If you want to use other colors like
          this: <b>border-b-*</b>
        </p>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderBottom;
