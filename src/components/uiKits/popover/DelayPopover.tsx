import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Popover";
import { useState } from "react";
import { Button, Col, Popover, PopoverBody, PopoverHeader } from "reactstrap";

const DelayPopover = () => {
  const [popover, setPopover] = useState(false);
  return (
    <Col lg="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.DelayPopover} bodyClass="common-flex popover-wrapper">
        <Button color="primary" id="PopoverDelay">
          Delay Popover
        </Button>
        <Popover
          flip
          placement="right"
          delay={1500}
          isOpen={popover}
          target={"PopoverDelay"}
          toggle={() => setPopover(!popover)}
        >
          <PopoverHeader>Popover Title</PopoverHeader>
          <PopoverBody>And here&apos;s some amazing content. It&apos;s very engaging. Right?</PopoverBody>
        </Popover>
      </CommonCardWrapper>
    </Col>
  );
};
export default DelayPopover;
