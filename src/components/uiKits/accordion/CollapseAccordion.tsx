import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ButtonWithEvent, Href, LinkWithHref } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Accordion";
import Link from "next/link";
import { useState } from "react";
import { Button, Card, CardBody, Col, Collapse } from "reactstrap";

const CollapseAccordion = () => {
  const [open, setOpen] = useState(false);
  return (
    <Col md="6" sm="12">
      <CommonCardWrapper heading={CardHeaderData.CollapseAccordion} bodyClass="collapse-accordion">
        <p className="common-flex">
          <Link href={Href} color="dark" className="btn btn-dark" onClick={() => setOpen(!open)}>
            {LinkWithHref}
          </Link>
          <Button color="dark" onClick={() => setOpen(!open)}>
            {ButtonWithEvent}
          </Button>
        </p>
        <Collapse isOpen={open} className="btn-dark">
          <Card>
            <CardBody className="btn-dark mb-0 text-light dark-accordion">
              Some placeholder content for the collapse component. This panel is hidden by default but revealed when the
              user activates the relevant trigger.
            </CardBody>
          </Card>
        </Collapse>
      </CommonCardWrapper>
    </Col>
  );
};
export default CollapseAccordion;
