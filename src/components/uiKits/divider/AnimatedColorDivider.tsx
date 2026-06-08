import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems } from "@/data/uiKits/Divider";
import { Col } from "reactstrap";

const AnimatedColorDivider = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderItems.AnimatedColorDivider} bodyClass="linear-divider">
        <h6>Main Heading</h6>
        <div className="animated-divider animated-line"></div>
        <p className="mb-0 c-light">
          This CSS divider embodies simplicity at its finest, yet it exudes an air of elegance and timelessness. Despite
          its minimalist design, it commands attention effortlessly. While the divider takes center stage in this
          arrangement, it seamlessly integrates with the overall aesthetic, allowing the backdrop image to shine
          through.{" "}
        </p>
      </CommonCardWrapper>
    </Col>
  );
};
export default AnimatedColorDivider;
