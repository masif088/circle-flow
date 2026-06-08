import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { AlertDataWithStrokeDark, AlertDataWithStrokeLight, CardHeaderData } from "@/data/uiKits/Alert";
import Link from "next/link";
import { Alert, Col, Row } from "reactstrap";

const IconswithAlerts = () => {
  return (
    <Col xl="12">
      <CommonCardWrapper heading={CardHeaderData.IconswithAlerts} bodyClass="alerts-icon">
        <Row>
          <Col md="6">
            {AlertDataWithStrokeLight.map((alert, index) => (
              <Alert key={index} color={alert.color} className={`d-flex align-items-center`}>
                <div>{alert.icon}</div>
                <span className="txt-light">
                  Use
                  <Link className="alert-link text-white mx-1" href={Href}>
                    {`"alert-${alert.color}"`}
                  </Link>
                  and
                  <Link className="alert-link text-white mx-1" href={Href}>
                    {`"stroke-${alert.color}"`}
                  </Link>
                  classes for alerts like this one.
                </span>
              </Alert>
            ))}
          </Col>
          <Col md="6">
            {AlertDataWithStrokeDark.map((alert, index) => (
              <Alert key={index} color={alert.color} className={`d-flex align-items-center`}>
                <div>{alert.icon}</div>
                <span className={alert.textColor}>
                  Use
                  <Link className={`alert-link text-${alert.textColor} mx-1`} href={Href}>
                    {`"alert-${alert.color}"`}
                  </Link>
                  and
                  <Link className={`alert-link text-${alert.textColor} mx-1`} href={Href}>
                    {`"stroke-${alert.color}"`}
                  </Link>
                  classes for alerts like this one.
                </span>
              </Alert>
            ))}
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default IconswithAlerts;
