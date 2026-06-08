import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Tree";
import { NestedItem, NestedSortableListProps } from "@/types/bonusUi";
import React, { useEffect, useRef } from "react";
import { Col, ListGroup, ListGroupItem } from "reactstrap";
import Sortable from "sortablejs";

const StackableSortableLists: React.FC<NestedSortableListProps> = ({ items }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const initSortable = (element: HTMLElement) => {
      Sortable.create(element, {
        group: "shared",
        animation: 150,
        handle: ".handle",
      });

      Array.from(element.querySelectorAll(".nested-sortable")).forEach((el) => {
        initSortable(el as HTMLElement);
      });
    };

    if (wrapperRef.current) {
      const listGroup = wrapperRef.current.querySelector("#stackableSortableLists");
      initSortable(listGroup as HTMLElement);
    }
  }, []);

  const renderItems = (items: NestedItem[]) => (
    <ListGroup className="nested-sortable">
      {items.map((item) => (
        <ListGroupItem key={item.id} tag="li" className="nested-1">
          <div className="handle d-flex align-items-center">
            <i className="fa fa-folder-open me-2"></i>
            {item.content}
          </div>
          {item.children && renderItems(item.children)}
        </ListGroupItem>
      ))}
    </ListGroup>
  );

  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.StackableSortableLists} bodyClass="stackable-list">
        <div ref={wrapperRef}>
          <Col>
            <ListGroup id="stackableSortableLists" tag="ul" className="nested-sortable p-0">
              {renderItems(items)}
            </ListGroup>
          </Col>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default StackableSortableLists;
