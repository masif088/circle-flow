import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Popover";
import { useState } from "react";
import { Button, Col, Popover, PopoverBody, PopoverHeader } from "reactstrap";

const PopoverOffset = () => {
  const [popover1, setPopover1] = useState(false);
  const [popover2, setPopover2] = useState(false);
  const toggle1 = () => setPopover1(!popover1);
  const toggle2 = () => setPopover2(!popover2);
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.PopoverOffset} bodyClass="common-flex popover-wrapper">
        <Button color="secondary" className="mb-0 me-0" id="PopoverOffset" onClick={toggle1}>
          Popover offset 50
        </Button>
        <Popover placement="right" isOpen={popover1} target="PopoverOffset" toggle={toggle1} offset={[50, 0]}>
          <PopoverHeader>Popover Title</PopoverHeader>
          <PopoverBody>{"And here's some amazing content. It's very engaging. Right?"}</PopoverBody>
        </Popover>

        <Button color="dark" className="mb-0 me-0" id="offset" onClick={toggle2}>
          Popover offset -50
        </Button>
        <Popover placement="left" isOpen={popover2} target="offset" toggle={toggle2} offset={[-50, 0]}>
          <PopoverHeader>Popover Title</PopoverHeader>
          <PopoverBody>
            {"Popovers are opt-in for effectiveness causes, in this way you have to initialize them yourself."}
          </PopoverBody>
        </Popover>
      </CommonCardWrapper>
    </Col>
  );
};

export default PopoverOffset;
