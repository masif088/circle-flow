import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Alert";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "react-feather";
import { Alert, Col } from "reactstrap";

const DismissingDarkAlert = () => {
  const [active, setActive] = useState(true);
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.DismissingDarkAlert} bodyClass="dark-alert-msg">
        <Alert color="dark" isOpen={active} toggle={() => setActive(false)}>
          <Heart />
          <p className="txt-light">
            The
            <Link className="alert-link txt-light mx-1" href={Href}>
              &quot;alert-dark&quot;
            </Link>
            class can be used to create an alert like this one.
          </p>
        </Alert>
      </CommonCardWrapper>
    </Col>
  );
};
export default DismissingDarkAlert;
