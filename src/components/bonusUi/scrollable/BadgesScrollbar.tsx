import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BadgeScrollData, CardHeaderData } from "@/data/bonusUi/Scrollable";
import ScrollBar from "react-perfect-scrollbar";
import { Badge, Col, ListGroup, ListGroupItem } from "reactstrap";

const BadgesScrollbar = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.BadgesScrollbar}>
        <ScrollBar className="vertical-scroll scroll-demo custom-scrollbar scroll-b-none">
          <ListGroup numbered className="scroll-rtl">
            {BadgeScrollData &&
              BadgeScrollData.map((item, index) => (
                <ListGroupItem
                  className={`d-flex align-items-start flex-wrap ${
                    index === BadgeScrollData.length - 1 ? "justify-content-between" : ""
                  }`}
                  key={index}
                >
                  <div className="ms-2 me-auto">{item.text}</div>
                  <Badge color={item.class} className="p-2" pill>
                    {item.badge}
                  </Badge>
                </ListGroupItem>
              ))}
          </ListGroup>
        </ScrollBar>
      </CommonCardWrapper>
    </Col>
  );
};
export default BadgesScrollbar;
