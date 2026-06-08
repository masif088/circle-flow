import { Href } from "@/constants";
import CountUp from "react-countup";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";

const WelcomeWalter = () => {
  return (
    <Col xxl="3" xl="4" md="6" className="custom-rs-4 box-col-6">
      <Card className="total-balance">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>
              Welcome, <span className="txt-primary">Emay Walter</span>
            </h5>
          </div>
          <div className="d-flex align-items-center f-light mt-1">
            <p className="mb-0">Your Balance</p>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <h3>
            $
            <span className="counter">
              <CountUp end={3050010} />
            </span>
          </h3>
          <p className="f-light">
            <span>Total</span>
            <span className="ms-2">
              USD 45,000 <span className="font-success">(67,11%)</span>
            </span>
          </p>
          <div className="common-f-start">
            <div className="d-flex">
              <span className="f-light me-3">Profit </span>
              <div className="bg-light-success">
                <i className="fa fa-arrow-up txt-success"></i>
              </div>
            </div>
            <div className="d-flex">
              <span className="f-light me-3">Loss</span>
              <div className="bg-light-danger">
                <i className="fa fa-arrow-down txt-danger"></i>
              </div>
            </div>
          </div>
          <Button color="light-primary" className="bg-light-primary font-primary w-100" href={Href}>
            Top Up Balance <i className="ms-2 icofont icofont-arrow-right"></i>
          </Button>
        </CardBody>
      </Card>
    </Col>
  );
};

export default WelcomeWalter;
