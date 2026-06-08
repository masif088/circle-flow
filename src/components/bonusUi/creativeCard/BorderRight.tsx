import CommonCardWrapper from "@/components/shared/CardWrapper";
import { EmailAddress } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/CreativeCard";
import { Col, Form, Input, Label } from "reactstrap";

const BorderRight = () => {
  return (
    <Col md="6" xs="12">
      <CommonCardWrapper heading={CardHeaderData.BorderRight} className="common-hover">
        <p>
          You can design your creative card by taking only the <strong>border-r-secondary</strong> class. If you want to
          use other colors like this: <strong>border-r-*</strong>
        </p>
        <Form>
          <Label>{EmailAddress}</Label>
          <Input type="email" placeholder="youremail@gmail.com" />
        </Form>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderRight;
