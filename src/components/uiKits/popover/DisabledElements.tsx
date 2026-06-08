import { Button, Col, Popover, PopoverBody, PopoverHeader } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Popover";
import { useState } from "react";

const DisabledElements = () => {
  const [popover, setPopover] = useState(false);
  return (
    <Col lg="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.DisabledElements} bodyClass="common-flex popover-wrapper">
        <Button color="primary" id={"PopoverDisable"} disabled>
          Disabled Button
        </Button>
        <Popover
          flip
          placement="right"
          isOpen={popover}
          target={"PopoverDisable"}
          toggle={() => setPopover(!popover)}
          trigger="hover"
        >
          <PopoverHeader>Disable Popover Title</PopoverHeader>
          <PopoverBody>And here&apos;s some amazing content. It&apos;s very engaging. Right?</PopoverBody>
        </Popover>
      </CommonCardWrapper>
    </Col>
  );
};
export default DisabledElements;
