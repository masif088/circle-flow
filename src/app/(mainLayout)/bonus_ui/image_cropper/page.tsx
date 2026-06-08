"use client";
import ImageCropperBody from "@/components/bonusUi/imageCropper/ImageCropperBody";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ImageCropperTitle } from "@/constants";
import { Card, Col, Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <div className="img-cropper">
        <Row>
          <Col sm="12">
            <Card>
              <CommonCardHeader title={ImageCropperTitle} />
              <ImageCropperBody />
            </Card>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default page;
