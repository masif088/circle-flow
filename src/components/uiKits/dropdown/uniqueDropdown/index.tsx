import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Dropdown";
import { Col } from "reactstrap";
import DropdownForm from "./DropdownForm";
import DropdownText from "./DropdownText";

const UniqueDropdown = () => {
  return (
    <Col md="6" className="order-xxl-0 order-lg-3">
      <CommonCardWrapper heading={CardHeaderData.UniqueDropdown} bodyClass="rtl-dropdown">
        <div className="common-flex">
          <DropdownForm />
          <DropdownText />
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default UniqueDropdown;
