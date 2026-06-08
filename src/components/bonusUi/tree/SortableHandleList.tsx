import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, HandlelistItems } from "@/data/bonusUi/Tree";
import { useEffect, useRef } from "react";
import { Col, ListGroup, ListGroupItem } from "reactstrap";
import Sortable from "sortablejs";

const SortableHandleList = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current) {
      const listGroup = wrapperRef.current.querySelector("#sortableHandleList");
      if (listGroup) {
        Sortable.create(listGroup as HTMLElement, {
          handle: ".handle",
          animation: 150,
        });
      }
    }
  }, []);

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.SortableHandleList} bodyClass="sortable-handler">
        <div ref={wrapperRef}>
          <ListGroup id="sortableHandleList">
            {HandlelistItems.map((item, index) => (
              <ListGroupItem key={index} className={`${index % 2 === 0 ? "light-background" : ""}`}>
                <i className="fa fa-arrows handle"></i>
                {item}
              </ListGroupItem>
            ))}
          </ListGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default SortableHandleList;
