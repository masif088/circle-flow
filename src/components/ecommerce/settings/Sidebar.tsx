import { SettingsTabsData } from "@/data/ecommerce/Settings";
import { WizardNavProps } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import { Nav, NavLink } from "reactstrap";

const Sidebar: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Nav className="flex-lg-column nav-primary" pills>
      {SettingsTabsData.map((data) => (
        <NavLink
          key={data.id}
          className={`${steps === data.id ? "active" : ""}`}
          onClick={() => activeCallBack(data.id)}
        >
          <SvgIcon className="stroke-icon" iconId={data.icon} />
          {data.title}
        </NavLink>
      ))}
    </Nav>
  );
};

export default Sidebar;
