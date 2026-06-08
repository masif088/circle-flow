import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ToggleWidthCollapse } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Accordion";
import { useState } from "react";
import { Button, Card, CardBody, Col, Collapse, Row } from "reactstrap";

const HorizontalAccordion = () => {
  const [open, setOpen] = useState(false);

  return (
    <Col md="6" sm="12">
      <CommonCardWrapper heading={CardHeaderData.HorizontalAccordion}>
        <div className="common-flex">
          <Button color="secondary" onClick={() => setOpen(!open)}>
            {ToggleWidthCollapse}
          </Button>
        </div>
        <Row>
          <Col xxl="8" xl="12">
            <Collapse isOpen={open} className={`mt-3`} horizontal>
              <div className="bg-light-secondary mb-0">
                <Card>
                  <CardBody className="accordion-h-space mb-0">
                    This is some placeholder content for a horizontal collapse. It&apos;s hidden by default and shown
                    when triggered.
                  </CardBody>
                </Card>
              </div>
            </Collapse>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalAccordion;
