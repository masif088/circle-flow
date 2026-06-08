import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Ratios";
import { Col } from "reactstrap";

const CustomRatio = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.CustomRatio}>
        <div className="ratio ratio-4x3">
          <iframe src="https://www.youtube.com/embed/FjFWBcQPzSI?si=ZNk3GFvFTpZkPRlU" title="YouTube video" allowFullScreen />
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default CustomRatio;
