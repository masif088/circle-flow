import { ImagePath } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import { getallCardTotal, getCartTotal } from "../../CustomFunctions";

const OrderDetails = () => {
  const { cart, tax } = useAppSelector((state) => state.cartData);
  return (
    <Col xl="4">
      <Card>
        <CardHeader>
          <h5>Order Details</h5>
        </CardHeader>
        <CardBody>
          <ul className="summery-contain">
            {cart.map((item) => (
              <li key={item.id}>
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/ecommerce/${item.image}`}
                  alt="headphone"
                  width={100}
                  height={100}
                  unoptimized
                />
                <h6>
                  {item.name} <span>X {item.total}</span>
                </h6>
                <h6 className="price">$ {getCartTotal(item)}</h6>
              </li>
            ))}
          </ul>
          <ul className="summary-total">
            <li>
              <h6>Subtotal</h6>
              <h6 className="price">$ {getallCardTotal(cart)}</h6>
            </li>
            <li>
              <h6>Shipping</h6>
              <h6 className="price">$ 0.00</h6>
            </li>
            <li>
              <h6>Tax</h6>
              <h6 className="price">$ {tax}%</h6>
            </li>
            <li>
              <h6>Coupon Code</h6>
              <h6 className="price">$ -0.00</h6>
            </li>
            <li className="list-total">
              <h6>Total </h6>
              <h6 className="price">$ {getallCardTotal(cart)}</h6>
            </li>
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderDetails;
