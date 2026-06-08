import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ImagesWithCheckboxs } from "@/constants";
import { ImageWithCheckboxData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Row } from "reactstrap";
import { CustomImagesWithCheckbox } from "./CustomImagesWithCheckbox";
import { DynamicImagesWithCheckbox } from "./DynamicImagesWithCheckbox";

const ImagesWithCheckbox = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={ImagesWithCheckboxs} span={ImageWithCheckboxData} />
        <CardBody>
          <div className="main-img-checkbox">
            <Row className="g-3">
              <CustomImagesWithCheckbox />
              <DynamicImagesWithCheckbox />
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ImagesWithCheckbox;
