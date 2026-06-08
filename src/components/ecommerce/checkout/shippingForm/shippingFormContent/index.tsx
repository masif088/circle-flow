import { ChangeEvent, useState } from "react";
import { Button, Col, Form, Row } from "reactstrap";
import HomeAndOfficeAddress from "./HomeAndOfficeAddress";
import NewAddressModal from "./NewAddressModal";
import ShippingMethods from "./ShippingMethods";

const ShippingFormContent = () => {
  const [radioBoxValues, setRadioBoxValues] = useState({ address: "", shippingMethod: "" });
  const updateFormData = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name;
    const value = event.target.value;
    setRadioBoxValues({ ...radioBoxValues, [name]: value });
  };
  const [showModal, setShowModal] = useState(false);
  const toggle = () => setShowModal(!showModal);

  return (
    <Form className="stepper-two needs-validation shipping-wizard" noValidate>
      <Row className="g-3">
        <Col xxl="5" md="6" className="box-col-6">
          <div className="shipping-title">
            <h6>Delivery Address</h6>
            <Button onClick={toggle} color="primary">
              <i className="fa fa-plus-square f-20" />
            </Button>
          </div>
          <NewAddressModal showModal={showModal} toggle={toggle} />
          <HomeAndOfficeAddress radioBoxValues={radioBoxValues} updateFormData={updateFormData} />
        </Col>
        <ShippingMethods radioBoxValues={radioBoxValues} updateFormData={updateFormData} />
      </Row>
    </Form>
  );
};
export default ShippingFormContent;
