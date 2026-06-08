import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, TooltipButtonData } from "@/data/uiKits/Tooltip";
import { Fragment, useState } from "react";
import { Col, Tooltip } from "reactstrap";

const IconsTooltip = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? null : index);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.IconsTooltip} bodyClass="svg-tooltip">
        <div className="common-flex">
          {TooltipButtonData &&
            TooltipButtonData.map((item, index) => (
              <Fragment key={index}>
                <div className={item.btnClass} id={`filled_${index}1`} onClick={() => toggleTooltip(index)}>
                  <i className={item.iconClass} />
                </div>
                <Tooltip isOpen={openIndex === index} target={`filled_${index}1`} toggle={() => toggleTooltip(index)}>
                  {item.tooltipTitle}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default IconsTooltip;
