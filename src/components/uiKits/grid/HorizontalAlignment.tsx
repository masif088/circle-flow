import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, Justifies } from "@/data/uiKits/Grid";
import { Col, Row } from "reactstrap";
import CommonFooter from "./CommonFooter";

const HorizontalAlignment = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper
        heading={CardHeaderData.HorizontalAlignment}
        footer={{
          content: <CommonFooter codeText=".justify-content-*" dataText=" start / center / end / around / between" />,
        }}
      >
        <div className="grid-showcase grid-align">
          {Justifies.map((justify) => (
            <Row key={justify} className={`justify-content-${justify} mb-3`}>
              <Col xs="5">
                <span className="bg-white d-block text-center p-2 border">One column</span>
              </Col>
              <Col xs="5">
                <span className="bg-white d-block text-center p-2 border">Two column</span>
              </Col>
            </Row>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalAlignment;
