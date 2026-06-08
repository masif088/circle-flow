import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, LightTooltipsData } from "@/data/uiKits/Tooltip";
import { Fragment, useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const LightTooltips = () => {
  const [openIndex, setOpenIndex] = useState(-1);
  const toggleTooltip = (index: number) => setOpenIndex(openIndex === index ? -1 : index);

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.LightTooltips}>
        <div className="common-flex">
          {LightTooltipsData &&
            LightTooltipsData.map((item, index) => (
              <Fragment key={index}>
                <Button
                  className={item.class}
                  color={item.class}
                  id={`color_${index}1`}
                  onClick={() => toggleTooltip(index)}
                >
                  {item.text}
                </Button>
                <Tooltip isOpen={openIndex === index} target={`color_${index}1`} toggle={() => toggleTooltip(index)}>
                  {item.text}
                </Tooltip>
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default LightTooltips;
