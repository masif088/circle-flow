import CommonModal from "@/components/shared/CommonModal";
import { FullScreenModalData } from "@/data/uiKits/Modal";
import { Fragment, useState } from "react";
import { ChevronsRight } from "react-feather";
import { Button } from "reactstrap";

const FullScreen = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = {
    isOpen: modal,
    header: true,
    class: "modal-fullscreen",
    toggler: toggle,
    title: "Extra large modal",
    bodyClass: "dark-modal",
  };
  return (
    <Fragment>
      <Button color="secondary" onClick={toggle}>
        Full Screen Modal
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
export default FullScreen;
