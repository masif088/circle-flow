import { ProductPriceDiscountNavData } from "@/data/ecommerce/Products";
import { WizardNavProps } from "@/types/forms";
import React from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const ProductPriceDiscountNav: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Nav className="discount-options" pills>
      {ProductPriceDiscountNavData.map((data) => (
        <NavItem key={data.id}>
          <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
            <span>{data.title}</span>
          </NavLink>
        </NavItem>
      ))}
    </Nav>
  );
};

export default ProductPriceDiscountNav;
