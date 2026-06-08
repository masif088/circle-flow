import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Tree";
import { SortableItem, SortableSwapListType } from "@/types/bonusUi";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { Col, ListGroup, ListGroupItem } from "reactstrap";
import Sortable from "sortablejs";

const SortableSwapLists: React.FC<SortableSwapListType> = ({ items: initialItems }) => {
  const listRef = useRef<HTMLUListElement>(null);
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    if (listRef.current) {
      Sortable.create(listRef.current, {
        animation: 150,
        handle: ".sortable-handle",
        onEnd: (evt) => {
          const updatedItems = [...items];
          const [movedItem] = updatedItems.splice(evt.oldIndex!, 1);
          updatedItems.splice(evt.newIndex!, 0, movedItem);
          setItems(updatedItems);
        },
      });
    }
  }, [items]);

  const renderItems = (items: SortableItem[], isTopLevel = false) => (
    <>
      {items.map((item) => (
        <ListGroupItem key={item.id} className="nested-1 sortable-item">
          <div className={isTopLevel ? "sortable-handle d-flex align-items-center" : "d-flex align-items-center"}>
            <Image src={`${ImagePath}/${item.image}`} alt="icon" className="me-2" width={20} height={20} unoptimized />
            {item.content}
          </div>
          {item.children && <ListGroup>{renderItems(item.children)}</ListGroup>}
        </ListGroupItem>
      ))}
    </>
  );

  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.SortableSwapLists} bodyClass="swap-wrapper">
        <ul className="p-0" ref={listRef} id="sortable-swap">
          {renderItems(items, true)}
        </ul>
      </CommonCardWrapper>
    </Col>
  );
};

export default SortableSwapLists;
