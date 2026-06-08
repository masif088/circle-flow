import CommonCardWrapper from "@/components/shared/CardWrapper";
import { DraggableCardHeader, FlatCardList } from "@/data/bonusUi/DraggableCard";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const FlatCard = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={DraggableCardHeader.FlatCard} className="b-r-0 list-with-icon">
        <ListGroup flush>
          {FlatCardList.map((item, index) => (
            <ListGroupItem key={index}>
              <i className={`icofont ${item.icon}`}></i>
              {item.text}
            </ListGroupItem>
          ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};

export default FlatCard;
