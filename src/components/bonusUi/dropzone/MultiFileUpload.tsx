import CommonCardWrapper from "@/components/shared/CardWrapper";
import CommonFileUpload from "@/components/shared/CommonFileUpload";
import { CardHeaderData } from "@/data/bonusUi/Dropzone";
import { Col } from "reactstrap";

const MultiFileUpload = () => {
  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderData.MultiFileUpload} bodyClass="dropzone-secondary">
        <CommonFileUpload multiple />
      </CommonCardWrapper>
    </Col>
  );
};
export default MultiFileUpload;
