import { Button, Col, Offcanvas, OffcanvasBody, OffcanvasHeader } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Offcanvas";
import Link from "next/link";
import { Href } from "@/constants";
import { useState } from "react";
import { ChevronRight } from "react-feather";

const InitialOffcanvas = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.InitialOffcanvas} bodyClass="common-flex common-offcanvas">
        <Button color="secondary" onClick={toggle}>
          Button with data-bs-target
        </Button>
        <Link href={Href} className="btn btn-primary" onClick={toggle}>
          Link with href
        </Link>
        <Offcanvas className="offcanvasTop" scrollable={false} isOpen={open} toggle={toggle} direction="start">
          <OffcanvasHeader toggle={toggle} className="pb-0">
            Main Offcanvas Title
          </OffcanvasHeader>

          <OffcanvasBody className="custom-scrollbar">
            <div className="large-modal-header">
              <ChevronRight />
              <h6>Web Design</h6>
            </div>
            <p className="modal-padding-space">
              We build specialized websites for companies, list them on digital directories, and set up a sales funnel
              to boost ROI.
            </p>

            <div className="large-modal-header">
              <ChevronRight />
              <h6>Content Marketing</h6>
            </div>
            <p className="modal-padding-space">
              Through better opportunities and knowledgeable marketing strategies, we aid business funnel. We won&apos;t
              only hit the target; instead, we&apos;ll aim higher and surpass the objectives.
            </p>

            <div className="large-modal-header">
              <ChevronRight />
              <h6>PPC</h6>
            </div>
            <p className="modal-padding-space">
              Customized advertising to increase visitors and improve conversion. To increase retention, identify the
              correct audience and remarket to them.
            </p>

            <div className="large-modal-header">
              <ChevronRight />
              <h6>UX Designer</h6>
            </div>
            <p className="modal-padding-space">
              The capacity to comprehend and experience other people&apos;s feelings is known as empathy. A positive
              consumer experience is prioritized by UX. The finest UX designers spend time studying individuals and
              their tendencies because of this. Designers may produce goods that genuinely engage and excite customers
              by having a thorough understanding of the end consumers.
            </p>
          </OffcanvasBody>
        </Offcanvas>
      </CommonCardWrapper>
    </Col>
  );
};
export default InitialOffcanvas;
