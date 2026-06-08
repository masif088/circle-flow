import CommonCardWrapper from "@/components/shared/CardWrapper";
import CommonModal from "@/components/shared/CommonModal";
import { CardHeaderData, ScrollingLongData } from "@/data/uiKits/Modal";
import { Fragment, useState } from "react";
import { ArrowRightCircle, ChevronsRight } from "react-feather";
import { Button, Col } from "reactstrap";

const ScrollingLongContentModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = {
    isOpen: modal,
    toggler: toggle,
    title: "Scrolling Long Modal",
    header: true,
    footer: true,
    button: "Save",
    bodyClass: "custom-scrollbar",
    scrollable: true,
  };

  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.ScrollingLongContentModal}>
        <Button color="secondary" onClick={toggle}>
          Scrolling Modal
        </Button>
        <CommonModal modalData={data}>
          <div className="large-modal-header">
            <ChevronsRight />
            <h6>Web Design</h6>
          </div>
          <p className="modal-padding-space">
            We build specialised websites for companies, list them on digital directories, and set up a sales funnel to
            boost ROI.
          </p>
          <div className="modal-details">
            <div className="web-content">
              <h6>Web Designer</h6>
              {ScrollingLongData &&
                ScrollingLongData.map((item, index) => (
                  <Fragment key={index}>
                    <div className={`d-flex ${item.class}`}>
                      <div className="flex-shrink-0">
                        <ArrowRightCircle className="svg-modal" />
                      </div>
                      <div className="flex-grow-1 ms-2">
                        <p className="m-0">{item.text}</p>
                      </div>
                    </div>
                    {index === 3 && <h6>UX Designer</h6>}
                  </Fragment>
                ))}
            </div>
          </div>
        </CommonModal>
      </CommonCardWrapper>
    </Col>
  );
};
export default ScrollingLongContentModal;
