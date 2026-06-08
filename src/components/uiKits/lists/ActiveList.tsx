import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ApexCharts, StarterKits, UIKits, WowAnimations } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/List";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const ActiveList = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.ActiveList} className="list-with-icon">
        <ListGroup>
          <ListGroupItem active>
            <i className="icofont icofont-arrow-right" /> {UIKits}
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" /> {WowAnimations}
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" /> {ApexCharts}
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" /> {StarterKits}
          </ListGroupItem>
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default ActiveList;
