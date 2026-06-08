import { CardHeaderData, SampleCardData } from "@/data/samplePage/samplePage";
import { Col } from "reactstrap";
import CommonCardWrapper from "../shared/CardWrapper";

const SamplePageContainer = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.SamplePage}>
        {SampleCardData.map((item, index) => (
          <p key={index}>
            <strong>{item.title}</strong>
            {item.content}
          </p>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};

export default SamplePageContainer;
