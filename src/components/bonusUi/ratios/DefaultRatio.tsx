import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Ratios";
import { Col } from "reactstrap";

const DefaultRatio = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultRatio}>
        <div className="ratio ratio-16x9">
          <iframe
            src="https://www.youtube.com/embed/FjFWBcQPzSI?si=ZNk3GFvFTpZkPRlU"
            title="YouTube video"
            allowFullScreen
          />
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default DefaultRatio;
