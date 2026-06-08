import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { Button, Card, CardBody, Col } from "reactstrap";

const BuyNow = () => {
  return (
    <Col xxl="3" lg="4" sm="6" className="box-col-4 ord-xl-7 ord-md-2 box-ord-7">
      <Card className="buy-card">
        <Image
          className="img-fluid common-img-size"
          src={`${ImagePath}/dashboard/purchase1.png`}
          alt="vector mens with laptop"
          width={100}
          height={100}
          unoptimized
        />
        <CardBody>
          <h6 className="mb-3">
            Buy
            <a className="txt-info" href={Href}>
              {" Pro Account "}
            </a>
            to Explore Premium Features
          </h6>
          <Button
            color="primary"
            className="purchase-btn btn-hover-effect f-w-500"
            href="https://1.envato.market/3GVzd"
            target="_blank"
          >
            Buy Now
          </Button>
        </CardBody>
      </Card>
    </Col>
  );
};

export default BuyNow;
