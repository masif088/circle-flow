import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Scrollable";
import Image from "next/image";
import ScrollBar from "react-perfect-scrollbar";
import { Col, Row } from "reactstrap";

const HorizontalScrollbar = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.HorizontalScrollbar}>
        <ScrollBar className="horizontal-scroll custom-scrollbar scroll-demo">
          <div className="horz-scroll-content">
            <Row>
              {[...Array(6)].map((_, index) => (
                <Col xs="2" key={index}>
                  <div className="horizontal-img">
                    <Image
                      width={100}
                      height={100}
                      unoptimized
                      className="img-fluid common-img-size"
                      src={`${ImagePath}/scrollbar/fashion${index + 1}.jpg`}
                      alt="user"
                    />
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </ScrollBar>
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalScrollbar;
