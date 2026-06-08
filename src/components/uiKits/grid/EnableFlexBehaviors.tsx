import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Grid";
import { Col } from "reactstrap";

const EnableFlexBehaviors = () => {
  return (
    <Col xl="5">
      <CommonCardWrapper heading={CardHeaderData.EnableFlexBehaviors}>
        <div className="flex-behaviors">
          <div className="d-flex p-2">I&apos;m a flexbox container!</div>
          <div className="d-inline-flex p-2">I&apos;m an inline flexbox container!</div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default EnableFlexBehaviors;
