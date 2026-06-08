import { BusinessNavData } from "@/data/forms/FormLayout";
import { WizardNavProps } from "@/types/forms";
import React from "react";
import { Nav, NavLink } from "reactstrap";

const BusinessNavComponent: React.FC<WizardNavProps> = ({ steps, activeCallBack }) => {
  const handleTab = (id: number | undefined) => {
    if (id !== undefined) activeCallBack(id);
  };
  return (
    <Nav className="horizontal-options" pills>
      {BusinessNavData.map((data, index) => (
        <NavLink key={index} className={steps === index + 1 ? "active" : ""} onClick={() => handleTab(data.id)}>
          <div className="horizontal-wizard">
            <div className="stroke-icon-wizard">
              <span>{index + 1}</span>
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
export default BusinessNavComponent;
