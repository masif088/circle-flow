import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ImagesWitRadio } from "@/constants";
import { ImageWithRadioData } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Row } from "reactstrap";
import CustomImagesWithRadio from "./CustomImagesWithRadio";
import DynamicImagesWithRadio from "./DynamicImagesWithRadio";

const ImagesWithRadio = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={ImagesWitRadio} span={ImageWithRadioData} />
        <CardBody>
          <div className="main-img-checkbox">
            <Row className="g-3">
              <CustomImagesWithRadio />
              <DynamicImagesWithRadio />
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ImagesWithRadio;
