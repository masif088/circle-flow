import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BorderWarningData, CardHeaderData } from "@/data/bonusUi/CreativeCard";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const BorderWarning = () => {
  return (
    <Col md="6" xl="4">
      <CommonCardWrapper heading={CardHeaderData.BorderWarning} className="common-hover">
        <ListGroup numbered>
          {BorderWarningData.map((item) => (
            <ListGroupItem className={`txt-${item.color} f-w-500`} key={item.id}>
              {item.text}
            </ListGroupItem>
          ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderWarning;
