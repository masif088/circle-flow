import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Tree";
import { useEffect, useRef } from "react";
import { Col, ListGroup, ListGroupItem } from "reactstrap";
import Sortable from "sortablejs";

const SimpleLists = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current) {
      const listGroup = wrapperRef.current.querySelector("#simpleLists");
      if (listGroup) {
        Sortable.create(listGroup as HTMLElement, {
          animation: 150,
        });
      }
    }
  }, []);

  return (
    <Col lg="4" sm="6">
      <CommonCardWrapper heading={CardHeaderData.SimpleLists}>
        <div ref={wrapperRef}>
          <ListGroup className="p-0" id="simpleLists">
            <ListGroupItem>Section 1</ListGroupItem>
            <ListGroupItem>Section 2</ListGroupItem>
            <ListGroupItem>Section 3</ListGroupItem>
            <ListGroupItem>Section 4</ListGroupItem>
            <ListGroupItem>Section 5</ListGroupItem>
          </ListGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default SimpleLists;
