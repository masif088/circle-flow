import { Href } from "@/constants";
import { DropdownProp } from "@/types/uiKits";
import { Fragment, useState } from "react";
import { ButtonGroup, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const DropdownCommon: React.FC<DropdownProp> = ({ item, toggleClass }) => {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen(!open);
  };

  return (
    <ButtonGroup className={item.divClass}>
      <Dropdown isOpen={open} toggle={toggle} direction={item.position ? item.position : "down"}>
        <DropdownToggle caret={true} className={toggleClass} color={item.class} size={item.size}>
          {item.text}
        </DropdownToggle>
        <DropdownMenu end={item.end} className={item.bodyClass}>
          {item.menulist &&
            item.menulist.map((item, index) => (
              <Fragment key={index}>
                {item.item && <DropdownItem href={Href}>{item.item}</DropdownItem>}
                {item.divider && <DropdownItem href={Href} divider></DropdownItem>}
              </Fragment>
            ))}
        </DropdownMenu>
      </Dropdown>
    </ButtonGroup>
  );
};
export default DropdownCommon;
