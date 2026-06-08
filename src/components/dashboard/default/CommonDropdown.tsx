import { Href } from "@/constants";
import React from "react";
import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

const CommonDropdown: React.FC = () => {
  return (
    <UncontrolledDropdown direction="down" className="icon-dropdown">
      <DropdownToggle color="transparent" caret={false} className="btn p-0">
        <i className="icon-more-alt" />
      </DropdownToggle>

      <DropdownMenu end>
        <DropdownItem href={Href}>Today</DropdownItem>
        <DropdownItem href={Href}>Tomorrow</DropdownItem>
        <DropdownItem href={Href}>Yesterday</DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default CommonDropdown;
