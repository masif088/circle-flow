import { Col } from "reactstrap";
import PrimaryVariation from "./PrimaryVariation";
import SecondaryVariation from "./SecondaryVariation";
import WarningVariation from "./WarningVariation";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Timeline";

const VariationTimeline = () => {
  return (
    <Col xxl="4" xl="5" className="notification box-col-12">
      <CommonCardWrapper heading={CardHeaderData.VariationTimeline} bodyClass="dark-timeline">
        <ul>
          <PrimaryVariation />
          <WarningVariation />
          <SecondaryVariation />
        </ul>
      </CommonCardWrapper>
    </Col>
  );
};
export default VariationTimeline;
