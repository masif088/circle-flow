import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Tooltip";
import { useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const DisabledTooltip = () => {
  const [openIndex, setOpenIndex] = useState(false);
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.DisabledTooltip} bodyClass="fill-tooltip">
        <div className="common-flex">
          <Button color="primary" id={`filled`} disabled onClick={() => setOpenIndex(!openIndex)}>
            Disabled button
          </Button>
          <Tooltip isOpen={openIndex} target={`filled`} toggle={() => setOpenIndex(!openIndex)}>
            Disabled tooltip
          </Tooltip>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default DisabledTooltip;
