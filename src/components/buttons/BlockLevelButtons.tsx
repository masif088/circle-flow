import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ButtonBlockData, CardHeaderData } from "@/data/buttons/Buttons";
import { Button, Col, Row } from "reactstrap";

const BlockLevelButtons = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.BlockLevelButtons} bodyClass="btn-groups">
        <Row className="g-3">
          {ButtonBlockData.map((block, index) => (
            <Col xs="12" key={index}>
              <div className="card-wrapper border rounded-3">
                <h6 className="sub-title fw-bold">{block.title}</h6>
                <div className={block.wrapperClass}>
                  {block.buttons.map((btn, i) => (
                    <Button className={btn.className} key={i} color="transparent">
                      {btn.label}
                    </Button>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default BlockLevelButtons;
