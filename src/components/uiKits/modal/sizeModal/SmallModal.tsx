import { Fragment, useState } from "react";
import { ChevronsRight } from "react-feather";
import { Button } from "reactstrap";
import { FullScreenModalData } from "@/data/uiKits/Modal";
import CommonModal from "@/components/shared/CommonModal";

const SmallModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = {
    isOpen: modal,
    header: true,
    toggler: toggle,
    title: "Small modal",
    size: "sm",
    bodyClass: "dark-modal",
  };
  return (
    <Fragment>
      <Button color="primary" onClick={toggle}>
        Small Modal
      </Button>
      <CommonModal modalData={data}>
        {FullScreenModalData &&
          FullScreenModalData.slice(0, 3).map((item, index) => (
            <Fragment key={index}>
              <div className="large-modal-header">
                <ChevronsRight />
                <h6>{item.title}</h6>
              </div>
              <p className={`modal-padding-space ${index === 2 ? "mb-0" : ""}`}>{item.text}</p>
            </Fragment>
          ))}
      </CommonModal>
    </Fragment>
  );
};
export default SmallModal;
