import { ImagePath } from "@/constants";
import Image from "next/image";
import { Col, Container, Row } from "reactstrap";

const EmptyCart = () => {
  return (
    <section className="cart-section section-b-space p-5">
      <Container fluid>
        <Row>
          <Col sm="12">
            <div>
              <Col sm="12" className="empty-cart-cls text-center">
                <Image
                  src={`${ImagePath}/product/order-trash.gif`}
                  alt="order-trash"
                  width={100}
                  height={100}
                  unoptimized
                />
                <h5 className="pb-2">
                  <strong>{"Cart Empty"}</strong>
                </h5>
                <h4>Explore Short list Items</h4>
              </Col>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
export default EmptyCart;
