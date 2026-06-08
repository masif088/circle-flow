import { Href } from "@/constants";
import React from "react";
import { UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";

const CommonDropdown: React.FC = () => {
  return (
    <UncontrolledDropdown direction="down" className="icon-dropdown">
      <DropdownToggle color="transparent" caret={false} className="btn p-0">
        <i className="icon-more-alt" />
      </DropdownToggle>

      <DropdownMenu end>
        <DropdownItem href={Href}>This Month</DropdownItem>
        <DropdownItem href={Href}>Previous Month</DropdownItem>
        <DropdownItem href={Href}>Last 3 Months</DropdownItem>
        <DropdownItem href={Href}>Last 6 Months</DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default CommonDropdown;
