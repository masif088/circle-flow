import { ImagePath } from "@/constants";
import Image from "next/image";
import { Col, Row } from "reactstrap";

const Invoice6Details = () => {
  return (
    <Row>
      <Col md="4">
        <div className="d-flex">
          <div className="media-left">
            <Image
              className="media-object rounded-circle img-60"
              src={`${ImagePath}/user/1.jpg`}
              alt="user"
              width={100}
              height={60}
              unoptimized
            />
          </div>
          <div className="flex-grow-1 m-l-20">
            <h4 className="media-heading">Johan Deo</h4>
            <p>
              JohanDeo@gmail.com
              <br />
              <span>555-555-5555</span>
            </p>
          </div>
        </div>
      </Col>
      <Col md="8">
        <div className="text-md-end" id="project">
          <h6>Project Description</h6>
          <p>
            You&apos;re Only As Good As Your Last Collection, Which Is An Enormous Pressure. Jeans Represent Democracy
            In Fashion.Fashion Is About Dressing According To What&apos;s Fashionable.
          </p>
        </div>
      </Col>
    </Row>
  );
};

export default Invoice6Details;
