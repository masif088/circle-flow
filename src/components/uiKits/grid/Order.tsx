import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OrderGridData } from "@/data/uiKits/Grid";
import { Col, Row } from "reactstrap";
import CommonFooter from "./CommonFooter";

const Order = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper
        heading={CardHeaderData.Order}
        footer={{ content: <CommonFooter codeText=".order-*" dataText="first / 2 / 3 / 4 / 5 / last" /> }}
      >
        <div className="grid-showcase">
          <Row className="g-2">
            {OrderGridData.map((item, index) => (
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
export default Order;
