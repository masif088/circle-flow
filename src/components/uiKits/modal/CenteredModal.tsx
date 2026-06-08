import CommonCardWrapper from "@/components/shared/CardWrapper";
import CommonModal from "@/components/shared/CommonModal";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Modal";
import Image from "next/image";
import { useState } from "react";
import { Button, Col } from "reactstrap";

const CenteredModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = { isOpen: modal, center: true, toggler: toggle };

  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.CenteredModal}>
        <Button color="success" onClick={toggle}>
          Vertically centered
        </Button>
        <CommonModal modalData={data}>
          <div className="modal-toggle-wrapper">
            <ul className="modal-img">
              <li className="text-center">
                <Image src={`${ImagePath}/gif/danger.gif`} alt="error" width={100} height={100} unoptimized />
              </li>
            </ul>
            <h5 className="text-center pb-2">Ohh! Something went wrong!</h5>
            <p className="text-center">
              {
                "Attackers on malicious activity may trick you into doing something dangrous like installing software or revealing your personal informations."
              }
            </p>
            <Button color="secondary" className="d-flex m-auto" onClick={toggle}>
              Close
            </Button>
          </div>
        </CommonModal>
      </CommonCardWrapper>
    </Col>
  );
};
export default CenteredModal;
