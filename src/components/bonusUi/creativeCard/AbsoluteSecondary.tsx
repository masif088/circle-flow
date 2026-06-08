import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ImagePath } from "@/constants";
import Image from "next/image";
import { Card, CardBody, Col } from "reactstrap";

const AbsoluteSecondary = () => {
  return (
    <Col sm="12" xl="6">
      <Card className="card-absolute">
        <CommonCardHeader headClass="bg-secondary" tagClass="txt-light" title="Absolute Card" />
        <CardBody>
          <div className="d-flex list-behavior-1 align-items-center">
            <div className="flex-shrink-0">
              <Image
                className="tab-img img-fluid"
                src={`${ImagePath}/blog/blog.jpg`}
                alt="home"
                width={100}
                height={100}
                unoptimized
              />
            </div>
            <div className="flex-grow-1">
              <p className="mb-xl-0 mb-sm-4">
                Absolute card is made by using <b>flex-shrink-0, flex-grow-1 & card-absolute </b> classes. you can do
                any of your designs using these classes. Subtracting the total size of all the flex items from the size
                of the flex container yields the leftover space.
              </p>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default AbsoluteSecondary;
