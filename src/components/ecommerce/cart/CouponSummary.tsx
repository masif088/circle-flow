import { useAppSelector } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import { Button, Card, CardBody, CardHeader, Col, Input, InputGroup, Row } from "reactstrap";
import { getallCardTotal } from "../CustomFunctions";

const HaveCouponSummary = () => {
  const { cart } = useAppSelector((state) => state.cartData);
  const { symbol } = useAppSelector((state) => state.product);
  const router = useRouter();

  return (
    <Col xl="3" className="box-col-4e xl-100">
      <Row>
        <Col xs="12" className="order-xl-0 order-1 order-xxl-2">
          <Card>
            <CardHeader>
              <div className="header-top">
                <h5>Summary</h5>
              </div>
            </CardHeader>
            <CardBody>
              <ul className="cart-summary">
                <li>
                  <h6>Subtotal </h6>
                  <span>
                    {symbol}
                    {getallCardTotal(cart)}
                  </span>
                </li>
                <li>
                  <h6>Coupon Discount</h6>
                  <span>(-) 0.00</span>
                </li>
                <li>
                  <h6>Shipping</h6>
                  <span className="txt-primary">Free</span>
                </li>
              </ul>
            </CardBody>
            <ul className="product-total">
              <li>
                <h4>Total</h4>
                <h4>
                  {symbol}
                  {getallCardTotal(cart)}
                </h4>
              </li>
              <li>
                <ul className="cart-buttons">
                  <li>
                    <Button color="primary" onClick={() => router.push(`checkout`)}>
                      Proceed to Checkout
                    </Button>
                  </li>
                  <li>
                    <Button
                      color="light"
                      className="btn-hover-effect"
                      onClick={() => router.push(`products/product_grid`)}
                    >
                      <span>
                        <i className="fa fa-caret-left fa-lg"></i>
                      </span>
                      Return to Shopping
                    </Button>
                  </li>
                </ul>
              </li>
            </ul>
          </Card>
        </Col>
        <Col xs="12" className="order-0 order-xxl-1">
          <Card>
            <CardBody>
              <div className="coupon-cart">
                <span className="pb-1">Have a Coupon&quest;</span>
                <InputGroup>
                  <Input type="text" placeholder="Enter Coupon Code Here..." />
                  <Button color="primary">Apply</Button>
                </InputGroup>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Col>
  );
};

export default HaveCouponSummary;
