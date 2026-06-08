import SvgIcon from "@/utils/SvgIcon";
import { useState } from "react";
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const ChatDropMenu = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggle = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggle} className="dropdown-form dropdown-toggle">
      <DropdownToggle color="transparent" className="p-0 border-0 bg-transparent">
        <i className="icon-plus" />
      </DropdownToggle>
      <DropdownMenu className="chat-icon dropdown-menu-start">
        <DropdownItem tag={"div"} className="mb-2 ">
          <SvgIcon iconId="camera" />
        </DropdownItem>
        <DropdownItem tag={"div"}>
          <SvgIcon iconId="attchment" />
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
};

export default ChatDropMenu;
