import { Button, Col, Popover, PopoverBody, PopoverHeader } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Popover";
import { useState } from "react";

const DismissPopover = () => {
  const [popover, setPopover] = useState(false);
  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderData.DismissPopover} bodyClass="common-flex popover-wrapper">
        <Button color="danger" id="PopoverDismissible">
          Dismissible Popover
        </Button>
        <Popover
          flip
          placement="top"
          isOpen={popover}
          target={"PopoverDismissible"}
          toggle={() => setPopover(!popover)}
          trigger="focus"
        >
          <PopoverHeader>Popover Title</PopoverHeader>
          <PopoverBody>And here&apos;s some amazing content. It&apos;s very engaging. Right?</PopoverBody>
        </Popover>
      </CommonCardWrapper>
    </Col>
  );
};
export default DismissPopover;
