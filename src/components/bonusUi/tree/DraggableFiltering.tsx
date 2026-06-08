import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Tree";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Col, ListGroup, ListGroupItem } from "reactstrap";
import Sortable from "sortablejs";

const DraggableFiltering = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current) {
      const listGroup = wrapperRef.current.querySelector("#draggable-filter");
      if (listGroup) {
        Sortable.create(listGroup as HTMLElement, {
          filter: ".filtered",
          animation: 150,
        });
      }
    }
  }, []);

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.DraggableFiltering} bodyClass="draggable-filter">
        <div ref={wrapperRef}>
          <ListGroup id="draggable-filter">
            <ListGroupItem>
              <Image
                className="rounded-circle"
                src={`${ImagePath}/user/1.jpg`}
                alt="user"
                width={100}
                height={100}
                unoptimized
              />
              Teresa J. Mosteller
            </ListGroupItem>
            <ListGroupItem>
              <Image
                className="rounded-circle"
                src={`${ImagePath}/user/3.png`}
                alt="user"
                width={100}
                height={100}
                unoptimized
              />
              Gloria D. Acheson
            </ListGroupItem>
            <ListGroupItem className="filtered list-light-primary">
              <Image
                className="rounded-circle"
                src={`${ImagePath}/user/2.jpg`}
                alt="user"
                width={100}
                height={100}
                unoptimized
              />
              Sharon C. Obrien
            </ListGroupItem>
            <ListGroupItem>
              <Image
                className="rounded-circle"
                src={`${ImagePath}/user/5.jpg`}
                alt="user"
                width={100}
                height={100}
                unoptimized
              />
              Bryan A. Owens
            </ListGroupItem>
          </ListGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default DraggableFiltering;
