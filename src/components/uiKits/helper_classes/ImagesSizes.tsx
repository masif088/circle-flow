import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, ImageSizesData, ImageSizesWithRadiusData } from "@/data/uiKits/HelperClasses";
import Image from "next/image";
import { Col, Row } from "reactstrap";

const ImagesSizes = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.ImagesSizes} bodyClass="main-divider">
        <Row className="g-3">
          <Col xs="12" className="helper-col-6">
            <div className="card-wrapper border rounded-3 h-100">
              <div className="gradient-border gap-3">
                {ImageSizesData.map((item, index) => (
                  <Image
                    key={index}
                    src={`${ImagePath}/blog/comment.jpg`}
                    alt={`img-size-${item.width}`}
                    width={item.width}
                    height={item.height}
                    unoptimized
                  />
                ))}
              </div>
            </div>
          </Col>
          <Col xs="12" className="helper-col-6">
            <div className="card-wrapper border rounded-3 h-100">
              <div className="gradient-border gap-3">
                {ImageSizesWithRadiusData.map((item, index) => (
                  <Image
                    key={index}
                    className={`${item.className}`}
                    src={`${ImagePath}/blog/comment.jpg`}
                    alt={`img-size-${item.width}`}
                    width={item.width}
                    height={item.height}
                    unoptimized
                  />
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default ImagesSizes;
