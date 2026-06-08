import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BadgeListData, CardHeaderData } from "@/data/uiKits/List";
import { Badge, Col, ListGroup, ListGroupItem } from "reactstrap";

const NumberedBadgeList = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.NumberedBadgeList} bodyClass="contextual-wrapper">
        <ListGroup numbered className="badge-list">
          {BadgeListData &&
            BadgeListData.map((item, index) => (
              <ListGroupItem key={index}>
                <div>{item.text}</div>
                <Badge color={item.badgeClass} className="p-2" pill>
                  {item.badgeText}
                </Badge>
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default NumberedBadgeList;
