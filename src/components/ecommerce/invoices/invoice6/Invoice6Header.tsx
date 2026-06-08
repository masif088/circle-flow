import { ImagePath } from "@/constants";
import Image from "next/image";
import CountUp from "react-countup";
import { Col, Row } from "reactstrap";

const Invoice6Header = () => {
  return (
    <>
      <div>
        <Row>
          <Col sm="6">
            <div className="d-flex">
              <div className="media-left">
                <Image
                  className="media-object img-60 for-light"
                  src={`${ImagePath}/other-images/logo-login.png`}
                  alt="login"
                  width={100}
                  height={60}
                  unoptimized
                />
                <Image
                  className="media-object img-60 for-dark"
                  src={`${ImagePath}/other-images/logo-light.png`}
                  alt="light"
                  width={100}
                  height={60}
                  unoptimized
                />
              </div>
              <div className="flex-grow-1 m-l-20 text-right">
                <h4 className="media-heading">Cuba</h4>
                <p>
                  hello@cuba.in
                  <br />
                  <span>289-335-6503</span>
                </p>
              </div>
            </div>
          </Col>
          <Col sm="6">
            <div className="text-md-end text-xs-center">
              <h3>
                Invoice #
                <span className="counter">
                  <CountUp end={1069} />
                </span>
              </h3>
              <p>
                Issued: May<span> 12, 2025</span>
                <br /> Payment Due: June <span>12, 2025</span>
              </p>
            </div>
          </Col>
        </Row>
      </div>
      <hr />
    </>
  );
};

export default Invoice6Header;
