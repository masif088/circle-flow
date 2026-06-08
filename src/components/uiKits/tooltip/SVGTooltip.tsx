import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, IconTooltipData } from "@/data/uiKits/Tooltip";
import SvgIcon from "@/utils/SvgIcon";
import { Fragment, useState } from "react";
import { Col, Tooltip } from "reactstrap";

const SVGTooltip = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? null : index);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.SVGTooltip} bodyClass="svg-tooltip">
        <div className="common-flex">
          {IconTooltipData &&
            IconTooltipData.map((item, index) => (
              <Fragment key={index}>
                <div className={item.bgColor} id={`filled_${index}0`} onClick={() => toggleTooltip(index)}>
                  <SvgIcon className={item.strokeColor} iconId={item.iconId} />
                </div>
                <Tooltip isOpen={openIndex === index} target={`filled_${index}0`} toggle={() => toggleTooltip(index)}>
                  {item.tooltipTitle}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default SVGTooltip;
