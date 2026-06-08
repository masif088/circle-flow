import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Timeline";
import { Col } from "reactstrap";
import HoverAnnualFunction from "./HoverAnnualFunction";
import HoverFresherInterview from "./HoverFresherInterview";
import HoverMeetup from "./HoverMeetup";

const HoverTimeline = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.HoverTimeline}>
        <ul className="square-timeline">
          <HoverAnnualFunction />
          <HoverFresherInterview />
          <HoverMeetup />
        </ul>
      </CommonCardWrapper>
    </Col>
  );
};
export default HoverTimeline;
