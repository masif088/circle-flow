import CommonCardWrapper from "@/components/shared/CardWrapper";
import CommonModal from "@/components/shared/CommonModal";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Modal";
import Image from "next/image";
import { useState } from "react";
import { Button, Col } from "reactstrap";

const StaticModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = { isOpen: modal, toggler: toggle, backdrop: "static", keyboard: false };

  return (
    <Col xl="4">
      <CommonCardWrapper heading={CardHeaderData.StaticModal}>
        <Button color="warning" onClick={toggle}>
          Static Backdrop Modal
        </Button>
        <CommonModal modalData={data}>
          <div className="modal-toggle-wrapper">
            <ul className="modal-img">
              <li className="text-center">
                <Image src={`${ImagePath}/gif/time.gif`} alt="error" width={100} height={100} unoptimized />
              </li>
            </ul>
            <h4 className="text-center pb-2">Failed to establish a connection.</h4>
            <p className="text-center">
              Getting back in touch in <b className="txt-warning">14 seconds...</b>
            </p>
            <Button color="warning" className="d-flex m-auto" onClick={toggle}>
              Close
            </Button>
          </div>
        </CommonModal>
      </CommonCardWrapper>
    </Col>
  );
};
export default StaticModal;
