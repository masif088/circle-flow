import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, HtmlTooltipData } from "@/data/uiKits/Tooltip";
import { Fragment, useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const HtmlTooltip = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.HtmlTooltip}>
        <div className="common-flex">
          {HtmlTooltipData &&
            HtmlTooltipData.map((item, index) => (
              <Fragment key={index}>
                <Button color={item.class} id={`html_${index}`} onClick={() => toggleTooltip(index)}>
                  {item.text}
                </Button>
                <Tooltip isOpen={openIndex === index} target={`html_${index}`} toggle={() => toggleTooltip(index)}>
                  {item.tooltip}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default HtmlTooltip;
