import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, FlippedTooltipData } from "@/data/uiKits/Tooltip";
import { Fragment, useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const OutlinedTooltip = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? null : index);
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.OutlinedTooltip}>
        <div className="common-flex">
          {FlippedTooltipData &&
            FlippedTooltipData.map((item, index) => (
              <Fragment key={index}>
                <Button outline={true} color={item.class} id={`filled_${index}`} onClick={() => toggleTooltip(index)}>
                  {item.text}
                </Button>
                <Tooltip isOpen={openIndex === index} target={`filled_${index}`} toggle={() => toggleTooltip(index)}>
                  {item.text}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default OutlinedTooltip;
