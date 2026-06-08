import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, CustomHeightProgressData } from "@/data/uiKits/ProgressBar";
import { Col, Progress, Row } from "reactstrap";

const CustomHeightProgressBars = () => {
  return (
    <Col xxl="6" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.CustomHeightProgressBars} bodyClass="progress-showcase">
        <Row>
          <Col>
            {CustomHeightProgressData.map((item, index) => (
              <div className="progress" style={{ height: `${item.height}px` }} key={index}>
                <Progress value={item.percent} bar color={item.bgClass} style={{ height: `${item.height}px` }} />
              </div>
            ))}
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default CustomHeightProgressBars;
