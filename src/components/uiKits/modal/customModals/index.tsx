import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Modal";
import { Col, Row } from "reactstrap";
import CustomModal1 from "./customModal1";
import CustomModal2 from "./CustomModal2";
import CustomModal3 from "./customModal3";

const CustomModals = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.CustomModals}>
        <Row className="g-3">
          <CustomModal1 />
          <CustomModal2 />
          <CustomModal3 />
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default CustomModals;
