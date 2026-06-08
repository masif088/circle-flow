import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AspectRatiosData, CardHeaderData } from "@/data/bonusUi/Ratios";
import { Col, Row } from "reactstrap";

const AspectRatios = () => {
  return (
    <Col xxl="12">
      <CommonCardWrapper heading={CardHeaderData.AspectRatios}>
        <Row className="gap-lg-0 gap-4">
          {AspectRatiosData.map((item, index) => (
            <Col lg="3" key={index}>
              <div className={`ratio ${item.class}`}>
                <iframe src={item.path} title="YouTube video" allowFullScreen />
              </div>
            </Col>
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default AspectRatios;
