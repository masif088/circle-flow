import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Dropdown";
import { useState } from "react";
import { Button, ButtonGroup, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const DropdownOptions = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  return (
    <Col xl="12" lg="6">
      <CommonCardWrapper heading={CardHeaderData.DropdownOptions} bodyClass="dark-dropdown-box0">
        <div className="common-flex dropdown-option">
          <Dropdown isOpen={open1} toggle={() => setOpen1(!open1)}>
            <DropdownToggle caret={true} color="secondary text-white">
              Offset
            </DropdownToggle>
            <DropdownMenu>
              <DropdownItem href={Href}>Action</DropdownItem>
              <DropdownItem href={Href}>Another action</DropdownItem>
              <DropdownItem href={Href}>Something else here</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <ButtonGroup>
            <Button color="secondary">Reference</Button>
            <Dropdown group isOpen={open2} toggle={() => setOpen2(!open2)}>
              <DropdownToggle caret={true} className="dropdown-toggle-split" color="secondary">
                <span className="visually-hidden">Toggle Dropdown</span>
              </DropdownToggle>
              <DropdownMenu>
                <DropdownItem href={Href}>Action</DropdownItem>
                <DropdownItem href={Href}>Another action</DropdownItem>
                <DropdownItem href={Href}>Something else here</DropdownItem>
                <DropdownItem href={Href} divider></DropdownItem>
                <DropdownItem href={Href}>Separated link</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </ButtonGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default DropdownOptions;
