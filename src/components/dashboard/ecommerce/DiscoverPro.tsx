import { ImagePath } from "@/constants";
import Image from "next/image";
import { Button, Card, CardBody, Col } from "reactstrap";

const DiscoverPro = () => {
  return (
    <Col xxl="3" xl="4" md="6" className="box-col-4 ord-xl-iv box-ord-4">
      <Card className="purchase-card discover">
        <Image
          className="img-fluid"
          src={`${ImagePath}/dashboard-2/discover.png`}
          alt="vector discover"
          width={100}
          height={100}
          unoptimized
        />
        <CardBody className="pt-3">
          <h5 className="mb-1">Discover Pro</h5>
          <p className="f-light">Advanced navigation system with traffic updates in real-time</p>
          <Button
            color="primary"
            className="purchase-btn btn-hover-effect f-w-500"
            href="https://1.envato.market/3GVzd"
            target="_blank"
          >
            Update Now
          </Button>
        </CardBody>
      </Card>
    </Col>
  );
};

export default DiscoverPro;
