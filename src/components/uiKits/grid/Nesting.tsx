import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, GridData } from "@/data/uiKits/Grid";
import { Col, Row } from "reactstrap";

const Nesting = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.Nesting}>
        <div className="grid-showcase">
          <Row className="g-3">
            {GridData.map((item, index) => (
              <Col xs={item.xs} key={index}>
                {item.isNested ? (
                  <div className="grid-wrapper pb-0">
                    <Row className="g-2">
                      {item.children?.map((child, childIndex) => (
                        <Col {...(child.xs && { xs: child.xs })} {...(child.sm && { sm: child.sm })} key={childIndex}>
                          <span className="border border-2 d-block text-center p-2">{child.text}</span>
                        </Col>
                      ))}
                    </Row>
                  </div>
                ) : (
                  <span className="border border-2 d-block text-center p-2">{item.text}</span>
                )}
              </Col>
            ))}
          </Row>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default Nesting;
