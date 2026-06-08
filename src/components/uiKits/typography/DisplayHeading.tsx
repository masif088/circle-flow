import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, DisplayHeadingsListItems } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const DisplayHeading = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderItems.DisplayHeading} bodyClass="d-flex flex-column gap-3">
        {DisplayHeadingsListItems.map((item, index) => (
          <span key={index}>{item.element}</span>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default DisplayHeading;
