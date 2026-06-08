import CommonCardWrapper from "@/components/shared/CardWrapper";
import { DefaultCardList, DraggableCardHeader } from "@/data/bonusUi/DraggableCard";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const DefaultCard = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={DraggableCardHeader.DefaultCard}>
        <ListGroup>
          {DefaultCardList.map((item, index) => (
            <ListGroupItem key={index} className={`${item.className || ""}`}>
              <i className="icofont icofont-arrow-right"></i>
              {item.text}
            </ListGroupItem>
          ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};

export default DefaultCard;
