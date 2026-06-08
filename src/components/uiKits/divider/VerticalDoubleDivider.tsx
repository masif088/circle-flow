import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, VerticalDividerMixedData } from "@/data/uiKits/Divider";
import SvgIcon from "@/utils/SvgIcon";
import { Col, Row } from "reactstrap";

const VerticalDoubleDivider = () => {
  return (
    <Col xxl="4" md="6" className="box-col-6">
      <CommonCardWrapper heading={CardHeaderItems.VerticalDoubleDivider} bodyClass="main-divider">
        <Row className="g-sm-2 d-flex double-divider gy-4">
          {VerticalDividerMixedData.map((item, index) => (
            <Col key={index} sm="3" xs="6">
              <div className="vertical-divider">
                <div className={`vertical-line ${item.lineClass}`}></div>
                {item.contentType === "text" ? (
                  <p className={item.contentClass}>{item.content}</p>
                ) : (
                  <SvgIcon className={item.contentClass} iconId={item.content} />
                )}
                <div className={`vertical-line ${item.lineClass}`}></div>
              </div>
            </Col>
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default VerticalDoubleDivider;
