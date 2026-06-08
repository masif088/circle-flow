import { Congratulations, ImagePath } from "@/constants";
import { FinishFormProps } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Col, Row } from "reactstrap";

const FinishForm: React.FC<FinishFormProps> = ({
  path = "gif/dashboard-8/successful.gif",
  svg = false,
  icon = false,
}) => {
  return (
    <>
      {!svg ? (
        <div className="needs-validation">
          <Row className="g-3">
            <Col xs="12">
              <div className="successful-form">
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/${path}`}
                  alt="successful"
                  width={100}
                  height={100}
                  unoptimized
                />
                <h3>{Congratulations}</h3>
                <p>{"Well done! You have successfully completed. "}</p>
              </div>
            </Col>
          </Row>
        </div>
      ) : (
        <div className="finish-shipping">
          {icon ? (
            <Image
              className="img-fluid"
              src={`${ImagePath}/${path}`}
              alt="successful"
              width={100}
              height={100}
              unoptimized
            />
          ) : (
            <SvgIcon iconId="ord-success" />
          )}
          <div className="mt-sm-3">
            <h5>Order Placed Successfully</h5>
            <p className="mb-0 c-o-light">A confirmation email with your order details has been sent to you.</p>
          </div>
        </div>
      )}
    </>
  );
};
export default FinishForm;
