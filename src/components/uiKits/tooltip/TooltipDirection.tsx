import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, TooltipPosition } from "@/data/uiKits/Tooltip";
import { Placement } from "@/types/uiKits";
import { Fragment, useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const TooltipDirection = () => {
  const [openIndex, setOpenIndex] = useState(-1);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? -1 : index);

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.TooltipDirection}>
        <div className="common-flex">
          {TooltipPosition &&
            TooltipPosition.map((item, index) => (
              <Fragment key={index}>
                <Button color={item.class} id={`direction_${index}`} onClick={() => toggleTooltip(index)}>
                  Tooltip on {item.position}
                </Button>
                <Tooltip
                  isOpen={openIndex === index}
                  placement={item.position as Placement}
                  target={`direction_${index}`}
                  toggle={() => toggleTooltip(index)}
                >
                  Tooltip on {item.position}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default TooltipDirection;
