import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/buttons/Buttons";
import Ripples from "react-ripples";
import { Button, Col } from "reactstrap";

const RippleButton = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.RippleButton} bodyClass="common-flex">
        {/* @ts-expect-error: react-ripples has incorrect TypeScript types */}
        <Ripples color="rgba(255,255,255,0.4)">
          <Button color="primary">Ripple Button</Button>
        </Ripples>
      </CommonCardWrapper>
    </Col>
  );
};
export default RippleButton;
