import { ChangeEvent, useState } from "react";
import { Row } from "reactstrap";
import CashOnDelivery from "./CashOnDelivery";
import CreditCardOption from "./CreditCardOption";
import PayPalOption from "./PayPalOption";

const PaymentForm = () => {
  const [payMethod, setPayMethod] = useState("");
  const updateFormData = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setPayMethod(value);
  };

  return (
    <div className="payment-info-wrapper">
      <Row className="shipping-method g-3">
        <PayPalOption payMethod={payMethod} updateFormData={updateFormData} />
        <CreditCardOption payMethod={payMethod} updateFormData={updateFormData} />
        <CashOnDelivery payMethod={payMethod} updateFormData={updateFormData} />
      </Row>
    </div>
  );
};
export default PaymentForm;
