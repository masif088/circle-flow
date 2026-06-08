import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { TelephoneInputTitle } from "@/constants";
import { TelephoneInputSubtitle } from "@/data/forms/FormWidget";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const TelephoneInput = () => {
  const [phone, setPhone] = useState("");

  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={TelephoneInputTitle} span={TelephoneInputSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="12" sm="12">
                <PhoneInput
                  country={"us"}
                  value={phone}
                  onChange={setPhone}
                  inputProps={{
                    name: "phone",
                    required: true,
                    autoFocus: true,
                  }}
                  enableSearch={true}
                  disableSearchIcon={false}
                  inputClass="my-input"
                  containerClass="my-container"
                  buttonClass="my-button"
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TelephoneInput;
