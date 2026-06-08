import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/CreativeCard";
import { Col } from "reactstrap";

const BorderTop = () => {
  return (
    <Col md="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.BorderTop} className="common-hover">
        <p>
          By using the border-color, we can give the border in the background direction in a creative way. You can
          design your creative card by taking only the <b>border-t-danger</b> class. If you want to use other colors
          like this: <b>border-t-*</b>
        </p>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderTop;
