import { SellerDataType } from "@/types/ecommerceType";
import SvgIcon from "@/utils/SvgIcon";
import { Button } from "reactstrap";

const CommonListCard = ({ item }: { item: SellerDataType }) => {
  return (
    <li className="seller-box">
      <div>
        <SvgIcon iconId={item.logo} />
        <div>
          <h5>{item.title}</h5>
          <span className="f-light">{item.subTitle}</span>
        </div>
      </div>
      <ul className="seller-profits">
        <li>
          <div className="common-space">
            <span>Total Orders</span>
            <span>{item.totalOrders}</span>
          </div>
        </li>
        <li>
          <div className="common-space">
            <span>Total Products </span>
            <span>{item.totalProducts}</span>
          </div>
        </li>
        <li>
          <div className="common-space">
            <span> Total Earnings</span>
            <span>{item.totalEarnings}</span>
          </div>
        </li>
      </ul>
      <Button color="primary" className="btn-hover-effect" href="seller_details">
        View
      </Button>
    </li>
  );
};

export default CommonListCard;
