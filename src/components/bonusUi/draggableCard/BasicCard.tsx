import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BasicCardList, DraggableCardHeader } from "@/data/bonusUi/DraggableCard";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const BasicCard = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={DraggableCardHeader.BasicCard} className="list-with-icon">
        <ListGroup>
          {BasicCardList.map((item, index) => (
            <ListGroupItem key={index}>
              <i className="icofont icofont-arrow-right"></i>
              {item}
            </ListGroupItem>
          ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};

export default BasicCard;
