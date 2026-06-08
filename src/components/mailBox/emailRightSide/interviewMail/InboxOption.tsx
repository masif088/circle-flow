import { useAppSelector } from "@/redux/hooks";
import SvgIcon from "@/utils/SvgIcon";
import { useState } from "react";
import { ButtonGroup, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const InboxOption = () => {
  const [fill, setFill] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggle = () => setDropdownOpen((prevState) => !prevState);
  const { openEmail } = useAppSelector((state) => state.mailBox);

  return (
    <div className="inbox-options">
      <span>Friday 07 Apr (4 hours ago)</span>
      <div className="light-square" onClick={() => setFill(!fill)}>
        <SvgIcon className={`important-mail ${openEmail?.star ? "active" : ""}`} iconId="mail-star" />
      </div>
      <div className="light-square" onClick={() => window.print()}>
        <SvgIcon iconId="print" />
      </div>
      <ButtonGroup className="light-square">
        <Dropdown isOpen={dropdownOpen} toggle={toggle}>
          <DropdownToggle color="" className="border-0 pt-3">
            <SvgIcon iconId="menubar" />
          </DropdownToggle>
          <DropdownMenu className="dropdown-block">
            <DropdownItem>
              <i className="fa fa-mail-reply" />
              Reply
            </DropdownItem>
            <DropdownItem>
              <i className="fa fa-mail-forward" />
              Forward
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </ButtonGroup>
    </div>
  );
};

export default InboxOption;
