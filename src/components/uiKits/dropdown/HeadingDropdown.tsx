import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Dropdown";
import { useState } from "react";
import { ButtonGroup, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const HeadingDropdown = () => {
  const [open, setOpen] = useState(false);

  return (
    <Col xl="4" sm="6">
      <CommonCardWrapper heading={CardHeaderData.HeadingDropdown} bodyClass="rtl-dropdown heading-dropdown">
        <div className="common-flex">
          <ButtonGroup>
            <Dropdown isOpen={open} toggle={() => setOpen(!open)}>
              <DropdownToggle caret color="success" className="rounded-pill text-white">
                Party
              </DropdownToggle>
              <DropdownMenu className="dropdown-block">
                <li>
                  <DropdownItem href={Href} className="fw-bold fs-6">
                    {"Party List"}
                  </DropdownItem>
                </li>
                <DropdownItem href={Href}>{"Balloons"}</DropdownItem>
                <DropdownItem href={Href}>{"Cake"}</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </ButtonGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default HeadingDropdown;
