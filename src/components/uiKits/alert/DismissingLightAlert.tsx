import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Alert";
import Link from "next/link";
import { useState } from "react";
import { Bell } from "react-feather";
import { Alert, Col } from "reactstrap";

const DismissingLightAlert = () => {
  const [active, setActive] = useState(true);
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.DismissingLightAlert} bodyClass="dark-alert-msg">
        <Alert color="bg-warning" isOpen={active} toggle={() => setActive(false)}>
          <Bell />
          <p>
            The
            <Link className="alert-link txt-warning mx-1" href={Href}>
              &quot;alert-bg-warning&quot;
            </Link>
            class can be used to create an alert like this one.
          </p>
        </Alert>
      </CommonCardWrapper>
    </Col>
  );
};
export default DismissingLightAlert;
