import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ColorTooltipData } from "@/data/uiKits/Tooltip";
import { Fragment, useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const ColoredTooltip = () => {
  const [openIndex, setOpenIndex] = useState(-1);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? -1 : index);

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.ColoredTooltip}>
        <div className="common-flex">
          {ColorTooltipData &&
            ColorTooltipData.map((item, index) => (
              <Fragment key={index}>
                <Button color={item.class} id={`color_${index}`} onClick={() => toggleTooltip(index)}>
                  {item.text}
                </Button>
                <Tooltip isOpen={openIndex === index} target={`color_${index}`} toggle={() => toggleTooltip(index)}>
                  {item.text}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ColoredTooltip;
