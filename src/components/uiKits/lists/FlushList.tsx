import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/List";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const FlushList = () => {
  return (
    <Col xl="4" md="12">
      <CommonCardWrapper heading={CardHeaderData.FlushList} className="list-with-icon">
        <ListGroup flush>
          <ListGroupItem>
            <i className="icofont icofont-chart-histogram-alt"> </i>
            Charts
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-warning"> </i>
            Alerts
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-cart"> </i>
            Cart
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-checked"> </i>
            Checkout
          </ListGroupItem>
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default FlushList;
