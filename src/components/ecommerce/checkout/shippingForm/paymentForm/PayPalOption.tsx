import { ImagePath } from "@/constants";
import { PaymentProps } from "@/types/forms";
import Image from "next/image";
import { Col, FormGroup, Input, Label } from "reactstrap";

const PayPalOption: React.FC<PaymentProps> = ({ payMethod, updateFormData }) => {
  return (
    <Col xs="12">
      <div className="card-wrapper border rounded-3 light-card">
        <div>
          <FormGroup className="form-check radio radio-primary">
            <Input
              id="shipping-choose5"
              type="radio"
              name="paymentMethodName"
              value="Paypal"
              checked={payMethod === "Paypal"}
              onChange={updateFormData}
            />
            <Label className="mb-0 f-w-500" htmlFor="shipping-choose5" check>
              {"Paypal"}
            </Label>
          </FormGroup>
          <p>{"You will be taken to the paypal website to finish your transaction safely"}</p>
        </div>
        <div>
          <Image src={`${ImagePath}/checkout/paypal.png`} alt="paypal" width={100} height={100} unoptimized />
        </div>
      </div>
    </Col>
  );
};
export default PayPalOption;
