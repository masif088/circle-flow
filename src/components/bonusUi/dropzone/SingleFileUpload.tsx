import CommonCardWrapper from "@/components/shared/CardWrapper";
import CommonFileUpload from "@/components/shared/CommonFileUpload";
import { CardHeaderData } from "@/data/bonusUi/Dropzone";
import { Col } from "reactstrap";

const SingleFileupload = () => {
  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderData.SingleFileupload} bodyClass="dropzone-secondary">
        <CommonFileUpload />
      </CommonCardWrapper>
    </Col>
  );
};
export default SingleFileupload;
