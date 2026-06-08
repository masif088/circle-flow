import { ShippingFormNavData } from "@/data/forms/FormLayout";
import { WizardNavProps } from "@/types/forms";
import { Nav, NavLink } from "reactstrap";

const ShippingFormNav: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Nav className="horizontal-options shipping-options" pills>
      {ShippingFormNavData.map((data) => (
        <NavLink
          key={data.id}
          className={`b-r-0 ${steps === data.id ? "active" : ""}`}
          onClick={() => activeCallBack(data.id)}
        >
          <div className="cart-options">
            <div className="stroke-icon-wizard">
              <i className={`fa fa-${data.icon}`} />
            </div>
            <div>
              <h6>{data.title}</h6>
            </div>
          </div>
        </NavLink>
      ))}
    </Nav>
  );
};
export default ShippingFormNav;
