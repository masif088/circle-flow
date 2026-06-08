import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";

const EmpoweringGrowth = () => {
  return (
    <Col xxl="3" xl="4" md="5" className="od-xl-2 box-col-4">
      <Card className="mobile-app-card social-empower">
        <CardHeader className="card-no-border pb-0">
          <h4 className="mb-1">Empowering Growth: </h4>
          <h6 className="c-o-light f-w-400 mb-4">Social Insights for Achievement</h6>
          <Button color="primary" className="purchase-btn btn-hover-effect f-w-500" href={Href}>
            Try Now
          </Button>
        </CardHeader>
        <CardBody className="p-0 text-end">
          <Image
            className="wavy common-img-size"
            src={`${ImagePath}/dashboard-5/wave.png`}
            alt="wave"
            width={100}
            height={100}
            unoptimized
          />
          <Image
            className="img-fluid"
            src={`${ImagePath}/dashboard-5/mobile-img.png`}
            alt="mobile"
            width={200}
            height={200}
            unoptimized
          />
        </CardBody>
      </Card>
    </Col>
  );
};

export default EmpoweringGrowth;
