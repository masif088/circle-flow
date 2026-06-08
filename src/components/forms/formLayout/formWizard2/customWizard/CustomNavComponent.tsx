import { CustomNavData } from "@/data/forms/FormLayout";
import { WizardNavProps } from "@/types/forms";
import React from "react";
import { Nav, NavLink } from "reactstrap";

const CustomNavComponent: React.FC<WizardNavProps> = ({ steps, activeCallBack }) => {
  const handleTab = (id: number | undefined) => {
    if (id !== undefined) activeCallBack(id);
  };
  return (
    <Nav className="horizontal-options" id="horizontal-wizard-tab" pills>
      {CustomNavData.map((data, index) => (
        <NavLink key={index} className={steps === index + 1 ? "active" : ""} onClick={() => handleTab(data.id)}>
          <div className="horizontal-wizard">
            <div className="stroke-icon-wizard">
              <i className={`fa fa-${data.icon}`} />
            </div>
            <div className="horizontal-wizard-content">
              <h6>{data.title}</h6>
            </div>
          </div>
        </NavLink>
      ))}
    </Nav>
  );
};

export default CustomNavComponent;
