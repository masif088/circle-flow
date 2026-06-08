import { FactorAuthentication, ImagePath, TwoFactorAuthenticationTitle } from "@/constants";
import Image from "next/image";
import { useState } from "react";
import { Button, Card, CardBody, Col } from "reactstrap";
import FirstModal from "./FirstModal";

const TwoFactorAuthentication = () => {
  const [modalOne, setModalOne] = useState(false);
  const toggle = () => setModalOne(!modalOne);
  return (
    <Col sm="12">
      <Card>
        <CardBody className="authentication-body">
          <div className="authentication-wrapper">
            <h5>{TwoFactorAuthenticationTitle}</h5>
            <p>{"Click on the authentication button below and scan the QR code"}</p>
            <Image
              className="common-img-size"
              src={`${ImagePath}/forms/qr-scan.png`}
              alt="qr-scan"
              width={100}
              height={100}
              unoptimized
            />
          </div>
          <Button color="primary" className="mt-5" onClick={toggle}>
            {FactorAuthentication}
          </Button>
          <FirstModal toggle={toggle} modalOne={modalOne} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default TwoFactorAuthentication;
