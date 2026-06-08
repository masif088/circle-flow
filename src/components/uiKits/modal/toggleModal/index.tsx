import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Modal";
import { Col } from "reactstrap";
import ToggleModalBody from "./ToggleModalBody";

const ToggleModal = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.ToggleModal}>
        <ToggleModalBody />
      </CommonCardWrapper>
    </Col>
  );
};
export default ToggleModal;
