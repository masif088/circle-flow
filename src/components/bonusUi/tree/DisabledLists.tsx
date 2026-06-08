import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DisabledListData } from "@/data/bonusUi/Tree";
import { useEffect, useRef } from "react";
import { Col, ListGroup, ListGroupItem } from "reactstrap";
import Sortable from "sortablejs";

const DisabledLists = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current) {
      const listGroup = wrapperRef.current.querySelector("#disable-list");
      if (listGroup) {
        Sortable.create(listGroup as HTMLElement, {
          sort: false,
          animation: 150,
        });
      }
    }
  }, []);

  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderData.DisabledLists}>
        <div ref={wrapperRef}>
          <ListGroup id="disable-list">
            {DisabledListData.map((item) => (
              <ListGroupItem key={item.id}>{item.content}</ListGroupItem>
            ))}
          </ListGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default DisabledLists;
