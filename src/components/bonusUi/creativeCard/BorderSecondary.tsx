import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BorderSecondaryData, CardHeaderData } from "@/data/bonusUi/CreativeCard";
import { Badge, Col, ListGroup, ListGroupItem } from "reactstrap";

const BorderSecondary = () => {
  return (
    <Col xs="12" xl="4">
      <CommonCardWrapper heading={CardHeaderData.BorderSecondary} className="common-hover">
        <ListGroup numbered className="scroll-rtl">
          {BorderSecondaryData &&
            BorderSecondaryData.map((item, index) => (
              <ListGroupItem className="d-flex align-items-start flex-wrap" key={index}>
                <div className="ms-2 me-auto">{item.text}</div>
                <Badge color={item.class} className="rounded-pill p-2">
                  {item.text2}
                </Badge>
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderSecondary;
