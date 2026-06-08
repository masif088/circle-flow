import { ProceedToBack, ProceedToNext } from "@/constants";
import { ActiveCallbackProp } from "@/types/forms";
import { ChangeEvent, Fragment, useState } from "react";
import { toast } from "react-toastify";
import { Button, Col, Row } from "reactstrap";
import HomeAndOfficeAddress from "./HomeAndOfficeAddress";
import NewAddressModal from "./NewAddressModal";
import ShippingMethods from "./ShippingMethods";

const ShippingFormContent: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const [radioBoxValues, setRadioBoxValues] = useState({ address: "", shippingMethod: "" });
  const { address, shippingMethod } = radioBoxValues;
  const updateFormData = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name;
    const value = event.target.value;
    setRadioBoxValues({ ...radioBoxValues, [name]: value });
  };
  const handleBackButton = () => activeCallBack(1);
  const handleNextButton = () => {
    if (address !== "" && shippingMethod !== "") activeCallBack(3);
    else return toast.error("please fill out all the fields before moving on to the next step");
  };
  const [showModal, setShowModal] = useState(false);
  const toggle = () => setShowModal(!showModal);

  return (
    <Fragment>
      <Row className="g-md-3 g-4">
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
        <ShippingMethods
          radioBoxValues={radioBoxValues}
          updateFormData={updateFormData}
          handleNextButton={handleNextButton}
          handleBackButton={handleBackButton}
        />
        <Col xs="12" className="text-end">
          <Button onClick={handleBackButton} color="primary" className="me-1">
            <i className="fa fa-truck proceed-prev pe-2" />
            {ProceedToBack}
          </Button>
          <Button onClick={handleNextButton} color="primary">
            {ProceedToNext}
            <i className="fa fa-truck proceed-next pe-2" />
          </Button>
        </Col>
      </Row>
    </Fragment>
  );
};
export default ShippingFormContent;
