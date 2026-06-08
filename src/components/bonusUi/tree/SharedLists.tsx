import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, Items1, Items2 } from "@/data/bonusUi/Tree";
import { useEffect, useRef } from "react";
import { Col, ListGroup, ListGroupItem, Row } from "reactstrap";
import Sortable from "sortablejs";

const SharedLists = () => {
  const leftListRef = useRef<HTMLDivElement>(null);
  const rightListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (leftListRef.current && rightListRef.current) {
      const listGroup1 = leftListRef.current.querySelector("#mix-left");
      const listGroup2 = rightListRef.current.querySelector("#mix-right");
      if (listGroup1) {
        Sortable.create(listGroup1 as HTMLElement, {
          group: "shared",
          animation: 150,
        });
      }
      if (listGroup2) {
        Sortable.create(listGroup2 as HTMLElement, {
          group: "shared",
          animation: 150,
        });
      }
    }
  }, []);

  return (
    <Col lg="4" sm="6">
      <CommonCardWrapper heading={CardHeaderData.SharedLists}>
        <Row>
          <Col xs="6">
            <div ref={leftListRef}>
              <ListGroup className="p-0" id="mix-left">
                {Items1.map((item, index) => (
                  <ListGroupItem key={index}>
                    <span>{item}</span>
                  </ListGroupItem>
                ))}
              </ListGroup>
            </div>
          </Col>
          <Col xs="6">
            <div ref={rightListRef}>
              <ListGroup className="p-0" id="mix-right">
                {Items2.map((item, index) => (
                  <ListGroupItem className="light-background" key={index}>
                    <span>{item}</span>
                  </ListGroupItem>
                ))}
              </ListGroup>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default SharedLists;
