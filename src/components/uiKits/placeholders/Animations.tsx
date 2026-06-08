import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Placeholders";
import { Col, Placeholder } from "reactstrap";

const Animations = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.Animations} bodyClass="animation-placeholder">
        <Placeholder animation="glow" tag="p" className="p-0">
          <Placeholder xs={12} color="light" />
        </Placeholder>
        <Placeholder animation="wave" tag="p" className="p-0">
          <Placeholder xs={12} color="light" />
        </Placeholder>
      </CommonCardWrapper>
    </Col>
  );
};
export default Animations;
