import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OffsetGridData } from "@/data/uiKits/Grid";
import { Col, Row } from "reactstrap";
import CommonFooter from "./CommonFooter";

const Offset = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper
        heading={CardHeaderData.Offset}
        footer={{ content: <CommonFooter codeText=".offset-*-*" dataText="1 / 2 / ... / 10 / 11" /> }}
      >
        <div className="grid-showcase">
          <Row className="g-2">
            {OffsetGridData.map((item, index) => (
              <Col {...(item.xs && { xs: item.xs })} {...(item.sm && { sm: item.sm })} className={item.col} key={index}>
                <span>{item.text}</span>
              </Col>
            ))}
          </Row>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default Offset;
