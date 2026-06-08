import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, VerticalDividerFillData } from "@/data/uiKits/Divider";
import SvgIcon from "@/utils/SvgIcon";
import { Col, Row } from "reactstrap";

const VerticalDottedDivider = () => {
  return (
    <Col xxl="4" md="6" className="box-col-6">
      <CommonCardWrapper heading={CardHeaderItems.VerticalDottedDivider} bodyClass="main-divider">
        <Row className="g-sm-2 d-flex dotted-divider gy-4">
          {VerticalDividerFillData.map((item, index) => (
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
export default VerticalDottedDivider;
