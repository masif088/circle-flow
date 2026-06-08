import { ProductTabs } from "@/data/ecommerce/Products";
import { WizardNavProps } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import { Col, Nav, NavItem, NavLink } from "reactstrap";

const AddProductLeftSide: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Col xxl="3" xl="4" className="box-col-4e sidebar-left-wrapper">
      <Nav className="sidebar-left-icons" id="add-product-pills-tab" pills>
        {ProductTabs.map((data) => (
          <NavItem key={data.id}>
            <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
              <div className="nav-rounded">
                <div className="product-icons">
                  <SvgIcon className="stroke-icon" iconId={data.icon} />
                </div>
              </div>
              <div className="product-tab-content">
                <h6>{data.title}</h6>
                <p>{data.description}</p>
              </div>
            </NavLink>
          </NavItem>
        ))}
      </Nav>
    </Col>
  );
};

export default AddProductLeftSide;
