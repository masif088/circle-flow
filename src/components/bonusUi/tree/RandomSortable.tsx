import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Tree";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Col } from "reactstrap";
import Sortable from "sortablejs";

const RandomSortable = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      Sortable.create(gridRef.current, {
        animation: 150,
      });
    }
  }, []);

  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.RandomSortable}>
        <div className="grid-box-wrapper" id="sortable-grids" ref={gridRef}>
          {dynamicNumber(12).map((_, index) => (
            <div className="grid-box" key={index}>
              <Image
                src={`${ImagePath}/social-app/post-${(index % 9) + 1}.png`}
                alt={`Post ${index + 1}`}
                width={90}
                height={90}
                unoptimized
              />
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default RandomSortable;
