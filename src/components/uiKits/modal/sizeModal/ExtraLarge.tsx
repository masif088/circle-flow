import CommonModal from "@/components/shared/CommonModal";
import { FullScreenModalData } from "@/data/uiKits/Modal";
import { Fragment, useState } from "react";
import { ChevronsRight } from "react-feather";
import { Button } from "reactstrap";

const ExtraLarge = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = {
    isOpen: modal,
    header: true,
    toggler: toggle,
    title: "Extra large modal",
    size: "xl",
    bodyClass: "dark-modal",
  };
  return (
    <Fragment>
      <Button color="info" onClick={toggle}>
        Extra large Modal
      </Button>
      <CommonModal modalData={data}>
        {FullScreenModalData &&
          FullScreenModalData.map((item, index) => (
            <Fragment key={index}>
              <div className="large-modal-header">
                <ChevronsRight />
                <h6>{item.title}</h6>
              </div>
              <p className="modal-padding-space">{item.text}</p>
            </Fragment>
          ))}
      </CommonModal>
    </Fragment>
  );
};
export default ExtraLarge;
