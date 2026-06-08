import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems } from "@/data/uiKits/Typography";
import { Col, Row } from "reactstrap";
import UnOrderList from "./UnOrderList";
import DescriptionList from "./DescriptionList";
import OrderList from "./OrderList";

const Listing = () => {
  return (
    <Col sm="12" className="listing">
      <CommonCardWrapper heading={CardHeaderItems.Listing} bodyClass="typography-list">
        <Row className="g-3">
          <UnOrderList />
          <OrderList />
          <DescriptionList />
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default Listing;
