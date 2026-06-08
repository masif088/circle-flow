import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/buttons/Buttons";
import { Row } from "reactstrap";
import VerticalVariations from "./VerticalVariations";
import HorizontalVariations from "./HorizontalVariations";

const ButtonVariations = () => {
  return (
    <CommonCardWrapper heading={CardHeaderData.ButtonVariations}>
      <Row className="g-3">
        <VerticalVariations />
        <HorizontalVariations />
      </Row>
    </CommonCardWrapper>
  );
};
export default ButtonVariations;
