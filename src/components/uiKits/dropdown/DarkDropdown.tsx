import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Dropdown";
import { useState } from "react";
import { Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const DarkDropdown = () => {
  const [open, setOpen] = useState(false);

  return (
    <Col xl="4" md="6" className="order-xl-0 order-lg-5">
      <CommonCardWrapper heading={CardHeaderData.DarkDropdown} bodyClass="dropdown-basic m-0 rtl-dropdown">
        <div className="common-flex dark-dropdown">
          <Dropdown isOpen={open} toggle={() => setOpen(!open)}>
            <DropdownToggle caret color="dark" className="text-white">
              Dark Night
            </DropdownToggle>
            <DropdownMenu dark className="dropdown-block">
              <DropdownItem href={Href} className="bg-dark text-light">
                {"Dark moon"}
              </DropdownItem>
              <DropdownItem href={Href}>{"Dark owl"}</DropdownItem>
              <DropdownItem href={Href}>{"Night fall"}</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default DarkDropdown;
