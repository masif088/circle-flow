import SvgIcon from "@/utils/SvgIcon";
import { Badge } from "reactstrap";
import CartHeaderList from "./CartList";

const Cart = () => {
  return (
    <li className="cart-nav onhover-dropdown">
      <div className="cart-box">
        <SvgIcon iconId="stroke-ecommerce" />
        <Badge color="danger" pill>
          2
        </Badge>
      </div>
      <div className="cart-dropdown onhover-show-div">
        <h6 className="f-18 mb-0 dropdown-title">Cart</h6>
        <CartHeaderList />
      </div>
    </li>
  );
};

export default Cart;
